"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { dataBase } from "@/db";
import { ProductType } from "@/app/types/ProductTypes";
import Image from "next/image";

import {
  Card,
  CardContent,
  CardDescription,
  CardTitle,
} from "@/components/ui/card";
import CardMenu from "@/app/components/CardMenu";
import CardPrice from "./card";
import { ArrowBigLeft, ArrowBigRight, ArrowLeftIcon, ArrowRight } from "lucide-react";
import CardMenu2 from "../components/Cardmenu2";
import Link from "next/link";

/* ================================
   EXTRAI TIPO PRINCIPAL DO PRODUTO
================================ */
const extractProductType = (category?: string): string => {
  if (!category) return "OUTROS";

  const c = category.toLowerCase();

  if (c.includes("pizza tamanho")) return "PIZZAS";
  if (c.includes("COMBOS DE LANCHES")) return "LANCHES";
  if (c.includes("espetinho")) return "ESPETINHOS";
  if (c.includes("porção")) return "PORÇÕES";
  if (c.includes("bebida")) return "BEBIDAS";
  return category.toUpperCase();
};

export default function MenuMain() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const [currentPage, setCurrentPage] = useState(0);

  const [showThursdayPromotion, setShowThursdayPromotion] = useState(false);

  useEffect(() => {
    // Promoção válida somente em 26/11/2026, no horário de Rondônia.
    const updatePromotion = () => {
      const parts = new Intl.DateTimeFormat("en-CA", {
        timeZone: "America/Porto_Velho",
        year: "numeric", month: "2-digit", day: "2-digit",
      }).formatToParts(new Date());
      const part = (type: string) => parts.find(p => p.type === type)?.value;
      setShowThursdayPromotion(
        [part("year"), part("month"), part("day")].join("-") === "2026-11-26"
      );
    };
    updatePromotion();
    const interval = window.setInterval(updatePromotion, 1000);
    document.addEventListener("visibilitychange", updatePromotion);
    return () => {
      window.clearInterval(interval);
      document.removeEventListener("visibilitychange", updatePromotion);
    };
  }, []);



  /* ================================
     AGRUPA PRODUTOS POR TIPO
  ================================ */
  const productsByType = useMemo(() => {
  const map: Record<string, ProductType[]> = {};

  dataBase.forEach((p) => {
    // verifica se existe ao menos uma variação ativa
    const hasActiveVariation = p.variations?.some(v => v.status);

    if (!hasActiveVariation) return;

    const type = extractProductType(p.categoryTitle);

    if (!map[type]) map[type] = [];
    if (p.id === "pizza-calabresa") {
      map[type].push(
        { ...p, variations: p.variations.map(v => ({ ...v, description: "Muçarela e calabresa." })) },
        {
          ...p,
          id: "pizza-calabresa-com-cebola",
          name: "PIZZA DE CALABRESA COM CEBOLA",
          variations: p.variations.map(v => ({ ...v, description: "Muçarela, calabresa e cebola." })),
        },
      );
      return;
    }
    map[type].push(p.id === "porcao-steak-frango" ? { ...p, imageUrlPry: "/steak-frango.png" } : p.id === "porcao-file-tambaqui" ? { ...p, imageUrlPry: "/file-tambaqui.png" } : p.id === "porcao-toresmo" ? { ...p, imageUrlPry: "/torresmo.png" } : p.id === "porcao-picanha-tiras" ? { ...p, imageUrlPry: "/picanha.png" } : p);
  });

  map["BEBIDAS"] = [...(map["BEBIDAS"] ?? []), ...[
  {
    "id": "caneca-chopp",
    "name": "CANECA DE CHOPP",
    "categoryTitle": "BEBIDAS",
    "typeMenu": false,
    "imageUrlPry": "/caneca-chopp.jpg",
    "variations": [
      {
        "category": "",
        "price": "12,00",
        "status": true
      }
    ]
  },
  {
    "id": "caneca-chopp-sujo",
    "name": "CANECA DE CHOPP SUJO",
    "categoryTitle": "BEBIDAS",
    "typeMenu": false,
    "imageUrlPry": "/caneca-chopp.jpg",
    "variations": [
      {
        "category": "",
        "price": "15,00",
        "status": true
      }
    ]
  }
, {
  "id": "torre-chopp",
  "name": "TORRE DE CHOPP",
  "categoryTitle": "BEBIDAS",
  "typeMenu": false,
  "imageUrlPry": "/torre-chopp.png",
  "variations": [
    {
      "category": "1 litro",
      "price": "44,99",
      "status": true
    },
    {
      "category": "2 litros",
      "price": "87,99",
      "status": true
    },
    {
      "category": "3 litros",
      "price": "124,99",
      "status": true
    }
  ]
}
]];

  const bebidas = map["BEBIDAS"] ?? [];
  const isChopp = (p: ProductType) => ["caneca-chopp", "caneca-chopp-sujo", "torre-chopp"].includes(p.id);
  const isBeer = (p: ProductType) => p.variations.some(v => v.category === "CERVEJAS" || v.category === "DRINKS PRONTOS");
  map["BEBIDAS"] = bebidas.filter(p => !isChopp(p) && !isBeer(p));
  map["CERVEJAS"] = bebidas.filter(isBeer);
  map["CHOPP"] = bebidas.filter(isChopp);
  return map;
}, [dataBase]);


  /* ================================
     TIPOS ORDENADOS PELO MENOR ID
  ================================ */
  const productTypes = useMemo(() => {
    const order = [
      "LANCHES", "COMBOS DE LANCHES", "PIZZAS", "PORÇÕES",
      "COMBOS DE PORÇÕES", "À LA CARTE", "CHOPP", "CERVEJAS",
      "DRINKS", "BEBIDAS", "SUCOS", "TERERÉ",
    ];
    return [
      ...order.filter(type => productsByType[type]?.length),
      ...Object.keys(productsByType).filter(type => !order.includes(type)),
    ];
  }, [productsByType]);

  useEffect(() => {
    const sections = scrollRef.current?.querySelectorAll<HTMLElement>("[data-index]");
    if (!sections) return;
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) setCurrentPage(Number((entry.target as HTMLElement).dataset.index));
      }
    }, { rootMargin: "-80px 0px -60% 0px", threshold: 0 });
    sections.forEach(section => observer.observe(section));
    return () => observer.disconnect();
  }, [productTypes.length]);

  useEffect(() => {
    const nav = navRef.current;
    const activeTab = nav?.querySelector<HTMLButtonElement>(`[data-tab-index="${currentPage}"]`);
    if (!nav || !activeTab) return;
    nav.scrollTo({
      left: activeTab.offsetLeft - (nav.clientWidth - activeTab.offsetWidth) / 2,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
    });
  }, [currentPage]);

  const goToSection = (index: number) => {
    scrollRef.current?.querySelector<HTMLElement>(`[data-index="${index}"]`)?.scrollIntoView({
      behavior: "smooth", block: "start",
    });
    setCurrentPage(index);
  };

  /* ================================
     RENDER
  ================================ */
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-orange-50 to-white">

      <header className="shrink-0 border-b bg-white px-4 py-2">
        <div className="flex items-center justify-center gap-3">
          <div className="relative h-16 w-32 shrink-0 overflow-hidden rounded-lg bg-black">
            <Image src="/IMG_6425.PNG" alt="Logo Brasa Burguer" width={1280} height={1254} priority className="absolute left-0 top-1/2 w-full -translate-y-1/2" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-orange-900">Brasa Burguer</h1>
            <p className="text-xs text-gray-600">Quarta a domingo · 18h às 23h</p>
          </div>
        </div>
        <details open className="mx-auto mt-2 max-w-xl text-center text-sm">
          <summary className="cursor-pointer font-semibold text-orange-900">Informações e contato</summary>
          <div className="mt-2 space-y-2 rounded-lg bg-orange-50 p-3">
            <p>Rua Bahia, 2310 — Centro</p>
            <p>Funcionamento: quarta a domingo, das 18h às 23h.</p>
            <div className="flex flex-wrap justify-center gap-2">
              <a href="https://wa.me/5569992479771" target="_blank" rel="noopener noreferrer" className="rounded-full bg-green-700 px-4 py-2 font-semibold text-white">WhatsApp: (69) 99247-9771</a>
              <a href="https://www.instagram.com/brasaburguer_eoe/" target="_blank" rel="noopener noreferrer" className="rounded-full bg-orange-900 px-4 py-2 font-semibold text-white">Instagram: @brasaburguer_eoe</a>
            </div>
          </div>
        </details>
      </header>


      {showThursdayPromotion && (
        <aside aria-label="Promoção de quinta-feira: drink em dobro" className="mx-auto w-full max-w-xl px-4 py-4">
          <button type="button" onClick={() => {
            const index = productTypes.indexOf("DRINKS");
            if (index >= 0) goToSection(index);
          }} className="block w-full overflow-hidden rounded-2xl bg-black shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-orange-700" aria-label="Ver drinks da promoção">
            <Image
              src="/drink-em-dobro-quinta-2026-11-26.png"
              alt="Quinta-feira: drink em dobro no Brasa Burguer. Caipirinhas, Moscow Mule e Beijo na Boca. Consulte as regras com o garçom."
              width={1024}
              height={1792}
              priority
              className="mx-auto h-auto max-h-[70vh] w-auto max-w-full object-contain"
            />
          </button>
        </aside>
      )}

      {/* MENU SUPERIOR */}
      <nav ref={navRef} className="sticky top-0 z-50 bg-white border-b shadow-sm p-3 flex gap-2 overflow-x-auto">
        {productTypes.map((type, index) => (
          <button
            key={type}
            data-tab-index={index}
            aria-current={currentPage === index ? "location" : undefined}
            onClick={() => goToSection(index)}
            className={`px-4 py-2 text-xs font-semibold rounded-full whitespace-nowrap transition
              ${currentPage === index
                ? "bg-black text-white font-bold"
                : "bg-gray-200 text-gray-700"
              }`}
          >
            {type}
          </button>
        ))}
      </nav>

      {/* CONTAINER HORIZONTAL */}
      <main
        ref={scrollRef}
        className="flex flex-col"
      >
        
        {productTypes.map((type, index) => (
          <section
            key={type}
            data-index={index}
            className="w-full scroll-mt-24 border-b border-orange-100 px-3 py-6"
          >
            {/* CONTEÚDO COM SCROLL */}
            <div className="pb-4">

              <h2 className="text-center text-4xl font-bold text-orange-900 uppercase tracking-widest mb-4">
                {type}
              </h2>

              {type === "DRINKS" && (
                <p className="text-center text-orange-900 mb-4">
                  Temos opções sem álcool. Confira a indicação em cada drink.
                </p>
              )}

              {type === "PIZZAS" && (
                
                <div className="mb-4">
                  <Card
                    className="flex flex-row items-center gap-4 w-full max-w-md p-2 transition-transform hover:scale-105"
                  >
                    <div className="relative w-30 h-30 flex-shrink-0 rounded">
                      <Image
                        src="/pizza_calabresa_e_mussarela.jpg"
                        alt="Pizza de calabresa e mussarela"
                        fill
                        className="object-cover rounded"
                      />
                    </div>
                    <CardContent className="flex-1 flex flex-col gap-1 p-1">
                      <CardTitle className="text-lg uppercase">
                        Tabela de preços
                      </CardTitle>
                      <CardDescription className="text-sm text-gray-500">
                        Pequena — 25 cm — R$ 55,99<br />
                        4 pedaços • 1 sabor  <br />
                        Média — 30 cm — R$ 69,99<br />
                        8 pedaços • até 2 sabores<br />
                        Grande — 35 cm — R$ 84,99<br />
                        8 pedaços • até 2 sabores<br />
                      </CardDescription>
                    </CardContent>
                  </Card>              
                    </div>
              )}
             
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {productsByType[type].map((product) => (
                  <CardMenu2
                    key={product.id}
                    product={product}
                    hideIllustrativeLabel={product.id === "porcao-batata-frita"}
                    illustrativeImage={product.id === "porcao-batata-frita" ? "https://www.papaleon.co.il/images/menu/chips.jpg" : product.categoryTitle === "SUCOS" ? "https://www.cardapiodigital.net/bododromo/gallery/cardapio/197_Bebidas.jpg" : product.id === "pizza-4-queijos" ? "https://www.primeiramesa.com.br/storage/restaurants/4643/gallery/cfe87d4ea7960b9e489d964d7fc8ec62.webp" : ["pizza-calabresa", "pizza-calabresa-com-cebola"].includes(product.id)
                      ? "https://compraremcolinas.com/pictures/listing-full/1/25.03.29.20.00-1743289240.1172-3158060.jpg"
                      : product.id === "pizza-mista"
                        ? "https://img0.didiglobal.com/static/soda_public/img_7478119b0c2d540133f7647e26b21f38.jpeg"
                        : undefined}
                  />
                ))}
              </div>
            </div>


          </section>
        ))}
      </main>
    </div>
  );
}




