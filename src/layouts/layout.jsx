import { Outlet } from 'react-router-dom'
import { Header } from '../components/Header/Header'
import { useEffect, useState } from 'react'
import { cardArray } from '../constants'

export const Layout = () => {
  const [searchText, setSearchText] = useState('')
  const [products, setProducts] = useState([])

  useEffect(() => {
    setProducts(cardArray)
  }, [])

  const handleSearch = ev => {
    setSearchText(ev.target.value)
  }

  const handleSearchArray = ev => {
    setProducts(
      cardArray.filter(item => {
        return item.title.includes(searchText) || item.price.includes(searchText)
      })
    )
  }
  console.log(products)

  return (
    <>
      <Header />
      <main>
        <section className="search">
          <div className="container">
            <div className="search-box">
              <input type="text" value={searchText} onChange={handleSearch} />
              <button className="btn btn-primary search-btn" onClick={handleSearchArray}>
                <img className="search-btn__icon" src="./img/ico/search.svg" alt="search" />
                <span className="search-btn__text">Найти</span>
              </button>
            </div>
          </div>
        </section>

        <Outlet context={{ products: products }} />
      </main>
    </>
  )
}
