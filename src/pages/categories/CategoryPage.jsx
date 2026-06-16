import { useParams } from 'react-router-dom'
import { categories } from '../../data/categories'
import CategoryPageTemplate from '../../components/categories/CategoryPageTemplate'
import NotFound from '../NotFound'

export default function CategoryPage() {
  const { slug } = useParams()
  const category = categories.find(c => c.slug === slug)
  if (!category) return <NotFound />
  return <CategoryPageTemplate category={category} />
}
