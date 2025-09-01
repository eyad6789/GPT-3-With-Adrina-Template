import React from 'react'
import './possibility.css'
import possibilityImage from '../../assets/possibility.png'

const possibility = () => {
        return ( <div className="gpt3__possibility section__padding" id="possibility">
                        <div className="gpt3__possibility-image">
                                <img src={possibilityImage} alt="possibility"/>
                        </div>
                    <div className="gpt3__possibility-content">
                            <h4>The Possibility of AI-Powered Solutions</h4>
                            <h1 className="gradient__text">GPT-3 is poised to revolutionize the way we build, deploy, and manage AI solutions.</h1>
                            <p>The Library is a powerful tool that can unlock the full potential of AI-powered solutions. It's a place where you can explore, learn, and grow your skills as an AI developer.</p>
                            <h4>The Possibility of AI-Powered Solutions</h4>
                    </div>
                </div>
        )
}

export default possibility
