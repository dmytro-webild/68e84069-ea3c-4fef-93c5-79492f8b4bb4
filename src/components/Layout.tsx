import { Outlet } from "react-router-dom";
import NavbarHairline from "@/components/navbars/NavbarHairline";
import FooterQuietColumns from "@/components/sections/footer/FooterQuietColumns";
import { Coffee, Leaf } from "lucide-react";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="default" data-card="glass" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarHairline
          brand="FORESTea"
          logoIcon={Leaf}
          navItems={[
            {
              name: "Menu",
              href: "#product"
            },
            {
              name: "Reviews",
              href: "#testimonial"
            },
            {
              name: "FAQ",
              href: "#faq"
            },
            {
              name: "Contact",
              href: "#contact"
            }
          ]}
          primaryButton={{
            text: "Visit us",
            href: "#contact"
          }}
        />
      </header>
      <main className="flex-grow" data-button="default" data-card="glass" data-pattern="none">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer">
        <FooterQuietColumns
          brand="FORESTea"
          brandIcon={Coffee}
          description="Artisan bingsu, warm waffles, and handcrafted lattes served daily in a cozy, welcoming space in Federal Way."
          columns={[
            {
              title: "Explore",
              items: [
                {
                  label: "Handcrafted Menu",
                  href: "#product"
                },
                {
                  label: "Guest Reviews",
                  href: "#testimonial"
                },
                {
                  label: "Cafe FAQ",
                  href: "#faq"
                },
                {
                  label: "Find Us",
                  href: "#contact"
                }
              ]
            },
            {
              title: "Visit Us",
              items: [
                {
                  label: "33304 Pacific Hwy S Ste 301, Federal Way, WA 98003",
                  href: "#contact"
                },
                {
                  label: "Mon–Sun: 11:00 AM – 9:30 PM",
                  href: "#contact"
                },
                {
                  label: "(253) 344-1088",
                  href: "tel:253) 344-1088"
                }
              ]
            },
            {
              title: "Connect",
              items: [
                {
                  label: "Get Directions",
                  href: "https://maps.google.com/?q=33304+Pacific+Hwy+S+Ste+301,+Federal+Way,+WA+98003"
                },
                {
                  label: "hello@foresteacafe.com",
                  href: "mailto:hello@foresteacafe.com"
                },
                {
                  label: "Contact & Support",
                  href: "#contact"
                }
              ]
            }
          ]}
          copyright="© 2026 FORESTea. All rights reserved."
        />
      </footer>
    </div>
  );
}
