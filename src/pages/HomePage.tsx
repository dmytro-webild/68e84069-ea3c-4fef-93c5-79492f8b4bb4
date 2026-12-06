import HeroBadgeCentered from "@/components/sections/hero/HeroBadgeCentered";
import GalleryGlassScroll from "@/components/sections/gallery/GalleryGlassScroll";
import TeamHairlineCards from "@/components/sections/team/TeamHairlineCards";
import PricingHairlineCards from "@/components/sections/pricing/PricingHairlineCards";
import FeaturesStackedGlass from "@/components/sections/features/FeaturesStackedGlass";
import TestimonialLogoCarousel from "@/components/sections/testimonial/TestimonialLogoCarousel";
import FaqCardGrid from "@/components/sections/faq/FaqCardGrid";
import ContactFormGlassPhoto from "@/components/sections/contact/ContactFormGlassPhoto";
import StrandField from "@/components/kit/StrandField";
import LoaderStrandRing from "@/components/loaders/LoaderStrandRing";
import { Cake, Coffee, Cookie, Croissant, Dessert, IceCream, Leaf, Snowflake, Sparkles } from "lucide-react";

export default function HomePage() {
  return (
    <>
      <StrandField

      />

      <LoaderStrandRing
        brand="FORESTea"
        introDelay={1.4}
      />

      <div id="hero" data-webild-section="HeroBadgeCentered" data-webild-section-id="HeroBadgeCentered-1" data-section="hero">
        <HeroBadgeCentered
          introDelay={1.4}
          badge={{
            label: "Welcome",
            text: "Federal Way's favorite dessert cafe",
            href: "#contact"
          }}
          title="Gourmet bingsu, warm waffles, slow afternoons"
          description="Handcrafted Korean shaved ice, crisp croffles, and lattes served daily in a warm, cozy space."
          primaryButton={{
            text: "Explore menu",
            href: "#product"
          }}
          secondaryButton={{
            text: "Find our cafe",
            href: "#contact"
          }}
          images={[
            {
              imageSrc: "https://img.b2bpic.net/free-photo/delicious-waffles-with-fruits_23-2148531609.jpg",
              imageAlt: "waffles with fresh fruit"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/dessert-restaurant-table_7939-3168.jpg",
              imageAlt: "dessert balls with berry sauce"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/green-tea-matcha-latte-white-cup_74190-7641.jpg",
              imageAlt: "green tea matcha latte"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/two-glasses-cold-coffee-with-milk-marble-surface_114579-90950.jpg",
              imageAlt: "two glasses of iced coffee"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/delicious-waffles-messy-arrangement_23-2147693421.jpg",
              imageAlt: "waffles with fruit and cream"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/decorative-dessert-with-red-berries-sauce-white-ceramic-plate_23-2148161584.jpg",
              imageAlt: "dessert with berry sauce and teapot"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/refreshing-iced-coffee-with-coffee-beans_84443-87130.jpg",
              imageAlt: "iced coffee with coffee beans"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/brownies-strainer-front-view_23-2148395211.jpg",
              imageAlt: "brownies with coffee and strainer"
            }
          ]}
        />
      </div>

      <div id="product" data-webild-section="GalleryGlassScroll" data-webild-section-id="GalleryGlassScroll-1" data-section="product" data-scene>
        <GalleryGlassScroll
          tag="Desserts & Coffee"
          title="Handcrafted menu"
          titleMuted="Made fresh daily"
          items={[
            {
              icon: Cake,
              title: "Strawberry Waffle",
              description: "Crisp waffle topped with fresh sliced strawberries and sweet chocolate drizzle.",
              imageSrc: "https://img.b2bpic.net/free-photo/top-view-waffle-cake-with-cream-plum-inside-plate-colored-background-fruit-cake-biscuit-sugar-sweet_140725-23205.jpg",
              imageAlt: "waffle with chocolate and plums"
            },
            {
              icon: Snowflake,
              title: "Mango Bingsu",
              description: "Fluffy snow-shaved ice crowned with generous sweet mango chunks.",
              imageSrc: "https://img.b2bpic.net/free-photo/composition-delicious-homemade-icecream_23-2148900954.jpg",
              imageAlt: "bowl of mango ice cream dessert"
            },
            {
              icon: Leaf,
              title: "Premium Matcha",
              description: "Vibrant high-grade matcha whisked smooth to order with velvety cream.",
              imageSrc: "https://img.b2bpic.net/free-photo/hot-matcha_1339-1836.jpg",
              imageAlt: "hot matcha"
            },
            {
              icon: Croissant,
              title: "Signature Croffle",
              description: "Buttery croissant waffle with a crispy exterior and soft layered center.",
              imageSrc: "https://img.b2bpic.net/free-photo/white-ceramic-teacup-brown-surface_417767-163.jpg",
              imageAlt: "cup of matcha latte with art"
            },
            {
              icon: Coffee,
              title: "Specialty Iced Coffee",
              description: "Smooth bold espresso drinks prepared with your choice of sweetness level.",
              imageSrc: "https://img.b2bpic.net/free-photo/iced-chocolate_1339-6387.jpg",
              imageAlt: "Iced Chocolate"
            }
          ]}
        />
      </div>

      <div id="team" data-webild-section="TeamHairlineCards" data-webild-section-id="TeamHairlineCards-1" data-section="team">
        <TeamHairlineCards
          tag="Our Artisans"
          title="The hands behind"
          titleMuted="every sweet creation."
          items={[
            {
              name: "Nathan Reid",
              role: "Head Pastry Chef",
              status: "Co-Founder",
              imageSrc: "https://img.b2bpic.net/free-photo/portrait-happy-male-baker-uniform_23-2147888483.jpg",
              imageAlt: "Portrait of happy male baker in uniform"
            },
            {
              name: "Molly Patel",
              role: "Lead Latte Artist",
              imageSrc: "https://img.b2bpic.net/free-photo/portrait-girl-barista-apron-looks-surprised-points-with-hand-stares-amazed-camera-works_1258-199429.jpg",
              imageAlt: "Portrait of girl barista in apron looks surprised points with hand and stares amazed at camera works"
            },
            {
              name: "Daniel Morales",
              role: "Bingsu Specialist",
              imageSrc: "https://img.b2bpic.net/free-photo/woman-having-iced-coffee-break-outside_23-2149567257.jpg",
              imageAlt: "man holding a glass of iced coffee"
            },
            {
              name: "Abigail Sullivan",
              role: "Cafe Manager",
              status: "Co-Founder",
              imageSrc: "https://img.b2bpic.net/free-photo/specialist-working_1098-13915.jpg",
              imageAlt: "Specialist working"
            },
            {
              name: "Jacob Turner",
              role: "Espresso Specialist",
              imageSrc: "https://img.b2bpic.net/free-photo/female-barista-prepares-espresso-from-coffee-machine-caf_23-2148209260.jpg",
              imageAlt: "Female barista prepares espresso from coffee machine in caf�"
            },
            {
              name: "Priya Hughes",
              role: "Guest Experience Lead",
              imageSrc: "https://img.b2bpic.net/free-photo/beautiful-woman-offers-you-her-cup-coffee-smiling-looking-happy-sitting-kitchen-enjoying_1258-201237.jpg",
              imageAlt: "Beautiful woman offers you her cup of coffee smiling and looking happy sitting in kitchen enjoying"
            }
          ]}
        />
      </div>

      <div id="pricing" data-webild-section="PricingHairlineCards" data-webild-section-id="PricingHairlineCards-1" data-section="pricing">
        <PricingHairlineCards
          tag="Menu Pricing"
          title="Handcrafted treats,"
          titleMuted="honest prices."
          primaryButton={{
            text: "View Full Menu",
            href: "#product"
          }}
          items={[
            {
              title: "Signature Drinks",
              price: "$1–10",
              unit: "per drink",
              description: "Freshly crafted matcha lattes, specialty lattes, and custom iced coffee beverages.",
              features: [
                "Custom sugar level options",
                "Iced and hot preparations",
                "Matcha and espresso drinks",
                "Dine-in or takeout available"
              ]
            },
            {
              title: "Artisan Waffles",
              price: "$1–10",
              unit: "per order",
              description: "Crispy croffles and warm waffles topped with fresh strawberries and chocolate.",
              features: [
                "Baked fresh to order",
                "Fresh fruit toppings",
                "Crispy outer croffle layer",
                "Decadent chocolate syrup"
              ]
            },
            {
              title: "Gourmet Bingsu",
              price: "$1–10",
              unit: "per bowl",
              description: "Authentic shaved ice desserts loaded with real mango and sweet toppings.",
              features: [
                "Generous mango toppings",
                "Finely shaved snow ice",
                "Sweet milk drizzling",
                "Great for sharing together"
              ]
            }
          ]}
        />
      </div>

      <div id="services" data-webild-section="FeaturesStackedGlass" data-webild-section-id="FeaturesStackedGlass-1" data-section="services" data-scene>
        <FeaturesStackedGlass
          tag="Our Craft"
          title="Artisanal treats made"
          titleMuted="fresh every single day."
          items={[
            {
              title: "Shaved snow bingsu",
              description: "Finely shaved milk snow layered with sweet mango, fresh berries, or rice cakes and decadent toppings.",
              imageSrc: "https://img.b2bpic.net/free-photo/side-view-cup-coffee-espress-with-cookies-rustic-backgraund_140725-12113.jpg",
              imageAlt: "cup of coffee with sugar cubes",
              button: {
                text: "View menu",
                href: "#product"
              }
            },
            {
              title: "Golden crispy croffles",
              description: "Freshly pressed croissant waffles topped with berries, rich chocolate drizzling, and scoops of ice cream.",
              imageSrc: "https://img.b2bpic.net/free-photo/top-view-waffle-biscuits-strawberries-plate-with-fork-knife-cloth-wooden-surface_141793-16554.jpg",
              imageAlt: "Top view of waffle biscuits and strawberries in plate with fork and knife on cloth and wooden surface",
              button: {
                text: "View menu",
                href: "#product"
              }
            },
            {
              title: "Handcrafted lattes & tea",
              description: "Rich matcha lattes, specialty iced coffees, and custom sweet tea blends balanced to your preferred sweetness.",
              imageSrc: "https://img.b2bpic.net/free-photo/iced-green-tea_1388-603.jpg",
              imageAlt: "Iced green tea",
              button: {
                text: "View menu",
                href: "#product"
              }
            }
          ]}
        />
      </div>

      <div id="testimonial" data-webild-section="TestimonialLogoCarousel" data-webild-section-id="TestimonialLogoCarousel-1" data-section="testimonial">
        <TestimonialLogoCarousel
          tag="Guest Stories"
          title="Words from"
          titleMuted="our visitors."
          secondaryButton={{
            text: "Find Our Cafe",
            href: "#contact"
          }}
          testimonials={[
            {
              quote: "Upscale dessert and beverage place, great for solo or group studying. You can even adjust the sugar level to your preference.",
              name: "Nathan Reid",
              role: "Local Guide",
              company: "Federal Way",
              icon: Coffee
            },
            {
              quote: "The staff were friendly and welcoming, and the atmosphere was cozy. My mango bingsu was so delicious!",
              name: "Molly Patel",
              role: "Federal Way Resident",
              company: "Federal Way",
              icon: Dessert
            },
            {
              quote: "Loved my visit! The croffle was a highlight, crispy on the outside, soft on the inside, and such a great treat.",
              name: "Daniel Morales",
              role: "Regular Guest",
              company: "Federal Way",
              icon: IceCream
            },
            {
              quote: "Such a lovely spot to take a break and enjoy a treat. Excellent macarons and top-notch matcha lattes.",
              name: "Abigail Sullivan",
              role: "Dessert Enthusiast",
              company: "Federal Way",
              icon: Cookie
            },
            {
              quote: "Kind service from staff and a really welcoming space for getting work done while enjoying fresh waffles.",
              name: "Jacob Turner",
              role: "Local Student",
              company: "Federal Way",
              icon: Sparkles
            }
          ]}
          labels={{
            previous: "Previous",
            next: "Next"
          }}
        />
      </div>

      <div id="faq" data-webild-section="FaqCardGrid" data-webild-section-id="FaqCardGrid-1" data-section="faq">
        <FaqCardGrid
          tag="Visiting Details"
          title="Before you stop by."
          titleMuted="Common questions."
          items={[
            {
              title: "Where is FORESTea located?",
              description: "We are located at 33304 Pacific Hwy S Ste 301, Federal Way, WA 98003."
            },
            {
              title: "What are your opening hours?",
              description: "We are open daily from 11:00 AM to 9:30 PM for dine-in, takeout, and no-contact delivery."
            },
            {
              title: "Is FORESTea a good spot to study?",
              description: "Yes! Our warm, cozy atmosphere and seating are ideal for solo studying, casual meetings, or relaxing with a drink."
            },
            {
              title: "What ordering options do you offer?",
              description: "We offer comfortable dine-in seating, quick takeout orders, and no-contact delivery options."
            },
            {
              title: "Can I adjust the sugar level on drinks?",
              description: "Yes, you can customize sweetness levels on our lattes and specialty tea drinks to suit your taste."
            },
            {
              title: "What signature treats are on the menu?",
              description: "We serve gourmet bingsu with fresh fruit, warm waffles, croffles, macarons, matcha lattes, and specialty coffee."
            }
          ]}
        />
      </div>

      <div id="contact" data-webild-section="ContactFormGlassPhoto" data-webild-section-id="ContactFormGlassPhoto-1" data-section="contact">
        <ContactFormGlassPhoto
          title="Plan your visit"
          titleMuted="or send us a note."
          labels={{
            firstName: "First name",
            lastName: "Last name",
            email: "Email address",
            company: "Party size",
            message: "How can we help?"
          }}
          placeholders={{
            firstName: "First name",
            lastName: "Last name",
            email: "hello@foresteacafe.com",
            company: "Studying, meeting, or group",
            message: "Ask about takeout, menu items, or seating."
          }}
          primaryButton={{
            text: "Send message"
          }}
          note="We respond promptly. Call (253) 344-1088 for immediate takeout requests."
          successText="Thank you for reaching out. We look forward to seeing you in Federal Way!"
          imageSrc="https://img.b2bpic.net/free-photo/cafe-female-phone-using-mobile_1303-2065.jpg"
          imageAlt="cafe female phone using mobile"
          sendingText="Sending..."
          errorText="Unable to send. Please call (253) 344-1088."
        />
      </div>
    </>
  );
}
