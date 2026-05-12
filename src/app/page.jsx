import ProductSection from "@/components/product";
import Banner from "../components/banner";
import RecipeCategorySlider from "@/components/recipes";
import FoodBanner from "@/components/bannersection";
import TestimonialSection from "@/components/review";
import NewsletterSection from "@/components/newslettersection";
import ContactForm from "@/components/contactform";
export default function Home() {
  return (
    <>
    
     <Banner />
    <RecipeCategorySlider />
    <ProductSection/>
    <FoodBanner/>
    <TestimonialSection />
    <ContactForm />
     <NewsletterSection />
    </>
  );
}