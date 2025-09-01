import React from 'react'
import {Brand, action, Article, Navbar, Action} from './components/components'
import {Blog, Features, Footer, Header, Possibility, WhatGPT3} from './containers'
import './App.css'

const App = () => {

        return ( <div className='App'>
                        <div className='gradient_bg'>
                                <Navbar />
                                <Header/>
                        </div>
                        <Brand/>
                        <WhatGPT3/>
                        <Features/>
                        <Possibility/>
                        <Action/>
                        <Blog/>
                        <Footer/>
                </div>
        )
}

export default App
