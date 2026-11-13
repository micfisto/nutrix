import React from "react";
import {aboutContent, infoBlocksDescriptions} from "../locales/aboutContent.js";
import CircleArrowIcon from "../assets/icons/arrow_circle_right.svg?react";

export default function AboutPage({lang = 'ru', setCurrentRoute}) {
    const content = aboutContent;
    const blocks = infoBlocksDescriptions;

    const handleDiscoverClick = () => {
        setCurrentRoute('main');
    };

    return (
        <div className="about-page">
            <section className="about-page__hero hero-section">
                <div className="aabout-page__hero-wrapper">
                    <div className="about-page__illustration">

                    </div>
                    <h2 className="about-page__hero hero-title">
                        {content.heroContentTitle[lang]}
                    </h2>
                    <p className="about-page__hero hero description">
                        {content.heroContentDescription[lang]}
                    </p>
                    <button type="button" className="about-page__disccover-btn" onClick={handleDiscoverClick}>
                        {content.discoverBtn[lang]}
                        <CircleArrowIcon className="about-page__disccover-btn-icon"/>
                    </button>
                </div>
            </section>
            <section className="about-page__about-section">
                <div className="about-page__info-block-light">
                    <div className="illustration"></div>
                    <h3 className="about-page__card-title">
                        {blocks.block1.title[lang]}
                    </h3>
                    <p className="about-page__card-description">
                        {blocks.block1.text[lang]}
                    </p>
                </div>
                <div className="about-page__info-block-dark">
                    <div className="illustration"></div>
                    <h3 className="about-page__card-title">
                        {blocks.block2.title[lang]}
                    </h3>
                    <p className="about-page__card-description">
                        {blocks.block2.text[lang]}
                    </p>
                </div>
                <div className="about-page__info-block-light">
                    <div className="illustration"></div>
                    <h3 className="about-page__card-title">
                        {blocks.block3.title[lang]}
                    </h3>
                    <p className="about-page__card-description">
                        {blocks.block3.text[lang]}
                    </p>
                </div>
                <div className="about-page__info-block-light">
                    <div className="illustration"></div>
                    <h3 className="about-page__card-title">
                        {blocks.block4.title[lang]}
                    </h3>
                    <p className="about-page__card-description">
                        {blocks.block4.text[lang]}
                    </p>
                </div>
            </section>
        </div>
    );
}