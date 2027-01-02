"use server";

import { revalidatePath, revalidateTag, updateTag } from "next/cache";
import { requireAdmin } from "@/lib/auth/dal";
import { createClient } from "@/lib/supabase/server";
import { AGENDA_TAG } from "@/lib/agenda/queries";
import { IMAGES_TAG } from "@/lib/images/queries";
import { SLOT_BY_KEY } from "@/lib/images/slots";
import { forwardToHubspot } from "@/lib/hubspot/forms";
import { getDictionary, isLocale } from "@/lib/i18n";

/*
  Manuell synk. updateTag tømmer cachen med én gang, så statusboksen viser
  det nye tallet. revalidateTag med «max» er den offentlige profilen: sidene
  får ferske data ved neste visning, uten å blokkere på hentingen.
*/
export async function syncAgendaNow() {
  await requireAdmin();
  updateTag(AGENDA_TAG);
  revalidateTag(AGENDA_TAG, "max");
  revalidatePath("/admin/arrangementer");
  revalidatePath("/admin");
  revalidatePath("/admin/statistikk");
}

/*
  Bilde til én bildeflate.

  Klienten har allerede krympet filen, men den valideres på nytt her. En
  Server Action er et POST-endepunkt som kan kalles med hva som helst, så
  det klienten påstår om type og størrelse teller ikke.

  Selve filen lagres med tidsstempel i navnet, aldri overskrevet. Da kan en
  gammel versjon ligge igjen i CDN-cachen uten å blande seg med den nye.
*/
const MAX_UPLOAD_BYTES = 5 * 1024 * 1024;
const ALLOWED_TYPES = ["image/webp", "image/jpeg", "image/png", "image/avif"];

export async function uploadSiteImage(
  form: FormData
): Promise<{ error?: string } | void> {
  await requireAdmin();

  const slot = String(form.get("slot") ?? "");
  const def = SLOT_BY_KEY.get(slot);
  if (!def) return { error: "Ukjent bildeflate." };

  const supabase = await createClient();

  if (form.get("reset") === "1") {
    const { data: existing } = await supabase
      .from("site_images")
      .select("path")
      .eq("slot", slot)
      .maybeSingle();

    await supabase.from("site_images").delete().eq("slot", slot);
    if (existing?.path) {
      await supabase.storage.from("site-images").remove([existing.path]);
    }
    refreshImages();
    return;
  }

  const alt_no = String(form.get("alt_no") ?? "").trim();
  const alt_en = String(form.get("alt_en") ?? "").trim();
  const caption = String(form.get("caption") ?? "").trim() || null;

  // Dekorative flater ligger bak et overlegg og trenger ingen alt-tekst
  if (!def.decorative && (!alt_no || !alt_en)) {
    return { error: "Alt-tekst må fylles ut på begge språk." };
  }
  if (def.hasCaption && caption && caption.length > 48) {
    return { error: "Bildeteksten kan være maks 48 tegn." };
  }

  const focal_x = clamp01(Number(form.get("focal_x")));
  const focal_y = clamp01(Number(form.get("focal_y")));

  const file = form.get("file");
  const hasNewFile = file instanceof File && file.size > 0;

  if (hasNewFile) {
    if (file.size > MAX_UPLOAD_BYTES) {
      return { error: "Bildet er for stort. Grensen er 5 MB etter krymping." };
    }
    if (!ALLOWED_TYPES.includes(file.type)) {
      return { error: "Filtypen støttes ikke." };
    }
  }

  const { data: existing } = await supabase
    .from("site_images")
    .select("path")
    .eq("slot", slot)
    .maybeSingle();

  if (!hasNewFile && !existing) {
    return { error: "Velg en bildefil først." };
  }

  let path = existing?.path ?? "";

  if (hasNewFile) {
    // Tidsstempel i navnet, så en ny opplasting aldri kolliderer med CDN-cachen
    const stamp = Date.now();
    path = `${slot}-${stamp}.webp`;

    const { error } = await supabase.storage
      .from("site-images")
      .upload(path, file, { contentType: file.type, upsert: false });
    if (error) return { error: `Opplastingen feilet: ${error.message}` };
  }

  const common = {
    path,
    alt_no: alt_no || def.fallbackAlt || def.label,
    alt_en: alt_en || def.fallbackAlt || def.label,
    caption: def.hasCaption ? caption : null,
    focal_x,
    focal_y,
    updated_at: new Date().toISOString(),
  };

  /*
    Uten ny fil er dette bare en redigering av alt-tekst eller fokuspunkt, og
    da skal width, height og blur stå urørt. Derfor update her og insert der,
    i stedet for en upsert som må oppgi alt.
  */
  const { error } = hasNewFile
    ? await supabase.from("site_images").upsert(
        {
          slot,
          ...common,
          width: Math.max(1, Number(form.get("width")) || 1),
          height: Math.max(1, Number(form.get("height")) || 1),
          blur_data_url:
            String(form.get("blur_data_url") ?? "").slice(0, 4000) || null,
        },
        { onConflict: "slot" }
      )
    : await supabase.from("site_images").update(common).eq("slot", slot);

  if (error) return { error: error.message };

  // Den gamle filen ryddes først når den nye ligger trygt i basen
  if (hasNewFile && existing?.path && existing.path !== path) {
    await supabase.storage.from("site-images").remove([existing.path]);
  }

  refreshImages();
}

function clamp01(n: number) {
  return Number.isFinite(n) ? Math.min(1, Math.max(0, n)) : 0.5;
}

/* Bildene ligger på alle fem offentlige sidene, så hele taggen friskes opp. */
function refreshImages() {
  // Bilder må være synlige på første sidevisning etter lagring. updateTag
  // utløper dataene umiddelbart, mens revalidateTag(..., "max") ville vist
  // gammel cache én gang til mens nye data ble hentet i bakgrunnen.
  updateTag(IMAGES_TAG);
  revalidatePath("/", "layout");
  revalidatePath("/admin/bilder");
}

/*
  Henvendelser fra kontaktskjemaet.

  Ingenting her rører de offentlige sidene, så det holder med revalidatePath
  på selve innboksen og oversikten.
*/
function refreshEnquiries() {
  revalidatePath("/admin/henvendelser");
  revalidatePath("/admin");
}

export async function setEnquiryStatus(form: FormData) {
  await requireAdmin();

  const id = String(form.get("id") ?? "");
  const status = String(form.get("status") ?? "");
  if (!id || !["new", "read", "archived"].includes(status)) return;

  const supabase = await createClient();
  await supabase.from("enquiries").update({ status }).eq("id", id);

  refreshEnquiries();
}

/*
  Send til HubSpot på nytt.

  Dette er grunnen til at henvendelsen lagres hos oss først: feiler
  videresendingen, er den ikke tapt, og et nytt forsøk er ett klikk. Typisk
  årsak er at HUBSPOT_FORM_GUID mangler eller er feil, eller at skjemaet i
  HubSpot har reCAPTCHA eller legal consent slått på — API-innsending virker
  ikke med noen av delene.
*/
export async function retryHubspotForward(form: FormData) {
  await requireAdmin();

  const id = String(form.get("id") ?? "");
  if (!id) return;

  const supabase = await createClient();
  const { data: enquiry } = await supabase
    .from("enquiries")
    .select(
      "name, email, message, org, marketing_consent, consent_text, source_path, locale, form_key, referrer, landing_path, utm_source, utm_medium, utm_campaign"
    )
    .eq("id", id)
    .maybeSingle();

  if (!enquiry) return;

  const dict = getDictionary(isLocale(enquiry.locale) ? enquiry.locale : "no");

  const result = await forwardToHubspot({
    name: enquiry.name,
    email: enquiry.email,
    message: enquiry.message,
    org: enquiry.org,
    marketingConsent: enquiry.marketing_consent,
    pageUri: enquiry.source_path,
    /*
      Ordlyden slik den sto da vedkommende huket av, ikke dagens tekst. Er
      teksten endret siden, skal HubSpot få det som faktisk ble samtykket i.
    */
    consentText: enquiry.consent_text ?? dict.contact.form.consent,
    privacyText: dict.contact.form.privacy,
    formKey: enquiry.form_key,
    attribution: {
      referrer: enquiry.referrer,
      landingPath: enquiry.landing_path,
      utmSource: enquiry.utm_source,
      utmMedium: enquiry.utm_medium,
      utmCampaign: enquiry.utm_campaign,
    },
  });

  /*
    Her er et vanlig update riktig: admin er innlogget, og RLS slipper
    gjennom på private.is_admin(). mark_enquiry_delivery er for besøkende,
    og ville uansett ikke tatt denne raden, siden den bare rører ferske
    rader som fortsatt står som «pending».
  */
  await supabase
    .from("enquiries")
    .update(
      result.ok
        ? { hubspot_state: "sent", hubspot_error: result.note ?? null }
        : { hubspot_state: "failed", hubspot_error: result.error }
    )
    .eq("id", id);

  refreshEnquiries();
}
