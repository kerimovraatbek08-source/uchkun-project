import type { Metadata } from "next";
import { ContactsPage } from "@/widgets/contacts";
import { PageHero } from "@/shared/ui/PageHero";



export default function Page() {
  return(
    <div>


    <PageHero
        title="Контакты"
        bgImage="/Фон.png"
        description="Вы можете посетить нас лично или связаться любым удобным способом."
        breadcrumbs={[
          { label: 'Контакты', href: '/contacts' },
        ]}
      />
    <ContactsPage />
    </div>
  ) 
}
