import { notFound } from "next/navigation";

/*
  Nyheter er skjult til det finnes saker med kilde. Siden svarer 404.
  Tekstutkastene ligger fortsatt i ordboken, men rendres ikke.
  Slå siden på igjen ved å gjengi innholdet her og lenke den fra Nav,
  Footer og app/sitemap.ts.
*/
export default function NewsPage() {
  notFound();
}
