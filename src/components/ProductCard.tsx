import { Badge } from "./ui/badge"
import {
    Card,
    CardContent
  } from "@/components/ui/card"


interface Props{
    img: string
    title: string
    discount_price: number
    price: number
    sels_count: number
    discount: number
}

export const ProductCard = ({img,title,discount_price,price,sels_count,discount}:Props ) => {
  return (
    <Card>
  <CardContent className="flex items-center gap-4 ">
    <img className="size-20 rounded-lg" src={img} alt={title} />
    <div className="flex justify-between items-start flex-1">
        <div className="space-y-2">
        <h3 className="text-xl font-bold">{title}</h3>
        <div className="flex gap-3">
            <p className="line-through">{price} so`m</p>
            <p className="text-green-500">{discount_price} so`m</p>
            <Badge variant={'destructive'}>-{discount}%</Badge>
        </div>
        </div>
    </div>
    <Badge variant={'default'} className="text-white bg-green-500 text-xl font-bold">{sels_count} sels</Badge>
  </CardContent>
</Card>
  )
}
