import { ProductCard } from "./ProductCard"
import { Button } from "./ui/button"
import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card"
import {ExternalLinkIcon} from 'lucide-react';


export const ProductsContent = () => {
    const data = [
        {
          img:"images/hp.png",
          title: "HP Victus 15-fa0031dx",
          discount_price: 18500000,
          price: 20500000,
          sels_count: 51,
          discount: 10,
        },
        {
          img: "images/hp15.png",
          title: "HP Pavilion 15-eg2035",
          discount_price: 16200000,
          price: 18000000,
          sels_count: 73,
          discount: 10,
        },
        {
          img:"images/hp-13.png",
          title: "HP Envy x360 13",
          discount_price: 19800000,
          price: 22000000,
          sels_count: 34,
          discount: 10,
        },
        {
          img:"images/hp-16.png",
          title: "HP Omen 16",
          discount_price: 24500000,
          price: 27500000,
          sels_count: 29,
          discount: 11,
        },
        {
          img:"images/hp-250.png",
          title: "HP 250 G8",
          discount_price: 10900000,
          price: 12500000,
          sels_count: 88,
          discount: 13,
        },
        {
          img: "images/hp-840.png",
          title: "HP EliteBook 840 G7",
          discount_price: 17500000,
          price: 19500000,
          sels_count: 41,
          discount: 10,
        },
        {
          img: "images/hp-450.png",
          title: "HP ProBook 450 G8",
          discount_price: 16800000,
          price: 19000000,
          sels_count: 56,
          discount: 12,
        },
        {
          img: "images/hp-14.png",
          title: "HP Stream 14",
          discount_price: 6900000,
          price: 8200000,
          sels_count: 102,
          discount: 16,
        },
        {
             img:"images/hp-2127.png",
          title: "HP 15s-eq2127",
          discount_price: 12800000,
          price: 14500000,
          sels_count: 67,
          discount: 12,
        },
        {
          img: "images/hp-firefly-14.png",
          title: "HP ZBook Firefly 14",
          discount_price: 23500000,
          price: 26000000,
          sels_count: 19,
          discount: 10,
        },
      
        {
          img:"images/hp-16-d0101.png",
          title: "HP Victus 16-d1011",
          discount_price: 22500000,
          price: 25000000,
          sels_count: 38,
          discount: 10,
        },
        {
          img: "images/hp-gaming-15.png",
          title: "HP Pavilion Gaming 15",
          discount_price: 21000000,
          price: 23500000,
          sels_count: 44,
          discount: 11,
        },
        {
          img:"images/HP Omen 17.png",
          title: "HP Omen 17",
          discount_price: 31500000,
          price: 35000000,
          sels_count: 12,
          discount: 10,
        },
        {
          img: "images/hp-book-850.png",
          title: "HP EliteBook 850 G8",
          discount_price: 19800000,
          price: 22500000,
          sels_count: 26,
          discount: 12,
        },
        {
          img: "images/HP ProBook 440 G9.png",
          title: "HP ProBook 440 G9",
          discount_price: 17200000,
          price: 19500000,
          sels_count: 39,
          discount: 11,
        },
        {
          img:"images/hp-14s.png",
          title: "HP 14s-fq0033",
          discount_price: 9900000,
          price: 11500000,
          sels_count: 91,
          discount: 14,
        },
        {
          img:"images/hp-15dw.png",
          title: "HP 15-dw3033",
          discount_price: 11900000,
          price: 13500000,
          sels_count: 78,
          discount: 12,
        },
        {
          img:"images/Spectre.png",
          title: "HP Spectre x360",
          discount_price: 28500000,
          price: 32000000,
          sels_count: 17,
          discount: 11,
        },
        {
          img: "images/Power.png",
          title: "HP ZBook Power G8",
          discount_price: 26500000,
          price: 29500000,
          sels_count: 21,
          discount: 10,
        },
        {
          img:"images/Chroowbook.png",
          title: "HP Chromebook 14",
          discount_price: 7500000,
          price: 9000000,
          sels_count: 110,
          discount: 17,
        },

        
        ];

  return (
    <div className="mx-auto max-w-[1440px] my-10">
    <Card>
    <CardHeader>
    <CardTitle className="text-fuchsia-600 text-3xl ">Uzum Market</CardTitle>
    <CardDescription>Card Description</CardDescription>
    <CardAction>
        <a href="https://uzum.uz/ru/search?query=hp%20noutbuk&needsCorrection=1"
         target="_blank" rel="nooperner noreferrer" >

        <Button variant="ghost" className="cursor-pointer flex items-center gap-2">More products <ExternalLinkIcon /></Button>
        </a>
    </CardAction>
  </CardHeader>
        <CardContent className="grid grid-cols-2 gap-4">
          {data.map((item,idx) => <ProductCard img={item.img} 
          title={item.title} price={item.price} 
          discount_price={item.discount_price} sels_count={item.sels_count} discount={item.discount}
            key={idx} /> )}
        </CardContent>      
    </Card>
    </div>
  )
}
