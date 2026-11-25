import React from "react";
import {aboutContent, infoBlocksDescriptions} from "../locales/aboutContent.js";
import CircleArrowIcon from "../assets/icons/arrow_circle_right.svg?react";
import "../styles/aboutPage/AboutPage.css";
import IllustrationDesktop from "../assets/illustrations/about-desktop.svg?react";
import IllustrationMobile from "../assets/illustrations/about-mobile.svg?react"

export default function AboutPage({lang = 'ru', setCurrentRoute}) {
    const content = aboutContent;
    const blocks = infoBlocksDescriptions;

    const handleDiscoverClick = () => {
        setCurrentRoute('main');
    };

    return (
        <div className="about-page">
            <section className="about-page__hero-section">
                <div className="about-page__hero-wrapper">
                    <div className="about-page__hero-content">
                        <h1 className="about-page__about-page__hero-title">
                            {content.heroContentTitle[lang].textBlock1} <span
                            className="accent-text">{content.heroContentTitle[lang].textBlock2}</span>
                        </h1>
                        <p className="about-page__hero-description">
                            {content.heroContentDescription[lang]}
                        </p>
                        <button type="button" className="about-page__discover-btn" onClick={handleDiscoverClick}>
                            {content.discoverBtn[lang]}
                            <CircleArrowIcon className="about-page__discover-btn-icon"/>
                        </button>
                    </div>
                    <div className="about-page__illustration">
                        <IllustrationDesktop className="about-page__hero-illustration-img about-page__hero-illustration-img--desktop"/>
                        <IllustrationMobile className="about-page__hero-illustration-img about-page__hero-illustration-img--mobile"/>
                    </div>
                </div>
            </section>
            <section className="about-page__about-section">
                <div className="about-page__info-block-dark">
                    <div className="illustration"></div>
                    <h3>{blocks.block1.title[lang]}</h3>
                    <p>{blocks.block1.text[lang]}</p>
                </div>
                <div className="about-page__info-block-light">
                    <div className="illustration"></div>
                    <h3>{blocks.block2.title[lang]}</h3>
                    <p>{blocks.block2.text[lang]}</p>
                </div>
                <div className="about-page__info-block-light">
                    <div className="illustration"></div>
                    <h3>{blocks.block3.title[lang]}</h3>
                    <p>{blocks.block3.text[lang]}</p>
                </div>
                <div className="about-page__info-block-dark">
                    <div className="illustration"></div>
                    <h3>{blocks.block4.title[lang]}</h3>
                    <p>{blocks.block4.text[lang]}</p>
                </div>
            </section>
        </div>
    );
}