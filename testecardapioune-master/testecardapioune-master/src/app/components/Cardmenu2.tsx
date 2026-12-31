import Image from "next/image";
import Price from "@/app/components/price";
import { ProductType } from "@/app/types/ProductTypes";
import {
  Card,
  CardContent,
  CardDescription,
  CardTitle,
} from "@/components/ui/card";

type ProductProps = {
  product: ProductType;
  illustrativeImage?: string;
  hideIllustrativeLabel?: boolean;
};

export default function CardMenu2({ product, illustrativeImage }: ProductProps) {
  const isPhotoTest = product.name === "BRASA BURGUER";
  const isCostela = product.name === "BRASA COSTELA";
  const isDefumado = product.name === "BRASA DEFUMADO";
  const isMandioca = product.id === "porcao-mandioca-frita";
  const isCalabresa = product.id === "porcao-calabresa";
  const isBatata = product.id === "porcao-batata-frita";
  const isBatataCheddar = product.name === "BATATA COM BACON E CHEDDAR";
  const isQueijoCrocante = product.name === "BRASA QUEIJO CROCANTE";
  const isOnion = product.name === "BRASA ONION";
  const isKids = product.name === "BRASA KIDS";
  const isFrangoCatupiry = product.id === "pizza-frango-catupiry";
  const isEstrogonofeCarne = product.id === "pizza-estrogonofe-carne";
  const isEstrogonofeFrango = product.id === "pizza-estrogonofe-frango";
  const isPizzaBacon = product.id === "pizza-bacon";
  const isDelCapo = product.id === "pizza-del-capo";
  const isPortuguesa = product.id === "112" && product.categoryTitle === "PIZZAS";
  const isPizzaBanana = product.id === "pizza-banana";
  const imageUrl = isMandioca
    ? "https://storage.alboom.ninja/sites/4709/albuns/534119/ilcao-50.jpg?t=1570622374"
    : isCalabresa
    ? "https://static.itdg.com.br/images/640-auto/6747357e8b20df03e3b1920eaf8d29e1/linguica-calabresa-acebolada.jpg"
    : isPizzaBanana
    ? "https://pizzabrasil.comprageral.com/_core/_uploads/2021/03/0036260321cj7j602baj.jpg"
    : isPortuguesa
    ? "https://static.wixstatic.com/media/c236a1_0bb0173308054c258d9cdac93c49eb2e~mv2.jpg"
    : isDelCapo
    ? "https://edburgpizzaria.lojazap.com/_core/_uploads/2023/07/1433270723fbibgca49c.webp"
    : isPizzaBacon
    ? "https://tb-static.uber.com/prod/image-proc/processed_images/64d61afb48a0fa1d3117b1c70630fff9/58f691da9eaef86b0b51f9b2c483fe63.jpeg"
    : isEstrogonofeFrango
    ? "https://alloydeliveryimages.s3.sa-east-1.amazonaws.com/item_images/12100/667b7e0bb4ea4r9914.webp"
    : isEstrogonofeCarne
    ? "/pizza-estrogonofe-carne.png"
    : isFrangoCatupiry
    ? "https://antobella.com.br/assets/pizza-frango-catupiry-RlLuov4T.jpg"
    : isKids
    ? "https://s3.us-west-2.amazonaws.com/whatsmenu/production/puxadinhoburguer/products/1161723/puxadinhoburguereu7mxr7qdts4hdywebp"
    : isOnion
    ? "https://mir-s3-cdn-cf.behance.net/project_modules/max_1200/716e20199811443.6657c0018af7c.jpg"
    : isQueijoCrocante
    ? "/brasa-queijo-crocante.png"
    : isBatataCheddar
    ? "/batata-cheddar-bacon-real.png"
    : isBatata
    ? "/batata-real.png"
    : isDefumado
    ? "https://static.wixstatic.com/media/fe8270_8a41689b0c2e4d34a8c632e7a7079532~mv2.png/v1/fill/w_980%2Ch_980%2Cal_c%2Cq_90%2Cusm_0.66_1.00_0.01%2Cenc_avif%2Cquality_auto/A7407297-Enhanced-NR%20copy.png"
    : isCostela
    ? "https://www.emborg.com/app/uploads/2023/06/1200x900px_114155_Emborg_Natural_Red_Cheddar_Mobile_Serving.png"
    : isPhotoTest
    ? "https://storage.googleapis.com/takeapp/media/clzfjh9zl00050cl94af04xa8.jpeg"
    : illustrativeImage ?? product.imageUrlPry;
  const isBeverage = product.categoryTitle === "BEBIDAS";
  const isIllustrative = isMandioca || isCalabresa || isPizzaBanana || isPortuguesa || isDelCapo || isPizzaBacon || isEstrogonofeFrango || isFrangoCatupiry || isKids || isOnion || isDefumado || isCostela || isPhotoTest || Boolean(illustrativeImage);

  return (
    <Card className="flex flex-row items-center gap-4 w-full max-w-md m-auto border-r-6 border-gray-800 border-t-0 border-l-0 rounded-r-lg shadow-md p-2 transition-transform hover:scale-105">
      
      {imageUrl && (
        <figure className={isBeverage ? "w-20 flex-shrink-0" : "w-24 flex-shrink-0"}>
          <div className={isBeverage ? "flex h-20 w-20 items-center justify-center gap-1 overflow-hidden rounded-lg bg-white" : "relative w-24 h-24 overflow-hidden rounded-lg"}>
            <div className={isBeverage ? "relative h-20 min-w-0 flex-1" : "contents"}>
            <Image
              src={imageUrl}
              alt={product.name}
              fill
              sizes={isBeverage ? "80px" : "96px"}
              unoptimized={isIllustrative}
              className={isBeverage ? "object-contain" : "object-cover rounded-lg"}
            />
            </div>
            {isBeverage && product.imageUrl && (
              <div className="relative h-20 min-w-0 flex-1">
                <Image src={product.imageUrl} alt={product.name + " — outra opção"} fill sizes="40px" className="object-contain" />
              </div>
            )}
          </div>
        </figure>
      )}

      {/* CONTEÚDO */}
      <CardContent className="min-w-0 flex-1 flex flex-col gap-2 p-1">
        <CardTitle className="text-lg uppercase">
          {product.name}
        </CardTitle>

        {/* VARIAÇÕES */}
        <div className="flex flex-col gap-2 mt-1">
          {product.variations
            .filter(variation => variation.status)
            .map((variation, index) => (
              <div key={index} className="flex flex-col gap-1 border-t pt-1">
                
                <div className="flex items-center justify-between">
                 
                  {variation.price && <> 
                  <span className="text-sm font-semibold text-gray-700">
                    {product.id === "cdb" ? "" : variation.category}
                  </span>
                  <Price priceItem={variation.price} />

                  </>
                  }

                </div>

                {variation.description && (
                  <CardDescription className="text-xs text-gray-500">
                    {product.id === "1400" && product.categoryTitle === "TERERÉ" ? (
                      <>
                        <strong className="block text-base font-bold text-gray-800 mb-2">
                          {variation.description.split(" Ervas:")[0]}
                        </strong>
                        {variation.description.includes(" Ervas:") && (
                          <span>Ervas:{variation.description.split(" Ervas:")[1]}</span>
                        )}
                      </>
                    ) : variation.description}
                  </CardDescription>
                )}
              </div>
            ))}
        </div>
      </CardContent>
    </Card>
  );
}

















