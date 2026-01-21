import { createFileRoute } from '@tanstack/react-router'
import { Header} from '@/components/Header'
import { ProductsContent } from '@/components/ProductsContent'

export const Route = createFileRoute('/')({
  component: App,
})

function App() {
  return (
   <>
   <Header/>
   <ProductsContent/> 
   </>
  )
}
