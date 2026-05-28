import { useQuery } from '@tanstack/react-query'
import React from 'react'
import axios from 'axios'
import { useGlobalContext } from './context'

const url = `https://api.unsplash.com/search/photos?client_id=${import.meta.env.VITE_API_KEY}`
console.log(import.meta.env.VITE_API_KEY)
// const url = 'https://api.unsplash.com/search/photos?client_id=Loh9-rG90GNDvAPXOMjQVPSwxhLpzZiFHerLLQmCJrg'
const Gallery = () => {
  const { searchTerm } = useGlobalContext()

  const response = useQuery({
    queryKey: ['images', searchTerm],
    queryFn: async () => {
      const result = await axios.get(`${url}&query=${searchTerm}`)
      return result.data
    },
  })

  if (response.isPending) {
    return (
      <section className='image-container'>
        <h4>Loading....</h4>
      </section>
    )
  }

  if (response.isError) {
    return (
      <section className='image-container'>
        <h4>There was an Error....</h4>
      </section>
    )
  }

  const result = response.data?.results || []

  console.log('result', result)

  if (result.length < 1) {
    return (
      <section className='image-container'>
        <h4>No results found....</h4>
      </section>
    )
  }

  return (
    <section className='image-container'>
      {result.map((item) => {
        const imageUrl = item?.urls?.regular

        return (
          <img
            src={imageUrl}
            key={item.id}
            alt={item.alt_description}
            className='img'
          />
        )
      })}
    </section>
  )
}

export default Gallery