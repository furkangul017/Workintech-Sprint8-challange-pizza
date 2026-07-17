import "./Home.css";

export default function Home({ onStartOrder }) {
    return (
        <>
            <section className="hero-section">
                <div className="hero-text-container">
                    <p className="brand-title">Teknolojik Yemekler</p>
                    <p class="promo-text">fırsatı kaçırma</p>
                    <div className="heading-container">
                        <h1 className="main-heading">KOD ACIKTIRIR</h1>
                        <h1 className="main-heading">PİZZA, DOYURUR</h1>
                    </div>

                    <button
                        className="home-order-button"
                        data-cy="order-button"
                        onClick={onStartOrder}
                    >
                        ACIKTIM
                    </button>
                </div>
            </section>
            <nav className="category-nav">
                <ul className="category-list">
                    <li className="category-item">
                        <a href="#" className="category-link">
                            <img src="/assets/iteration-2/icons/1.svg" alt="" />
                            <span>YENİ! Kore</span>
                        </a>
                    </li>

                    <li className="category-item">
                        <a href="#" className="category-link">
                            <img src="/assets/iteration-2/icons/2.svg" alt="" />
                            <span>Pizza</span>
                        </a>
                    </li>

                    <li className="category-item">
                        <a href="#" className="category-link">
                            <img src="/assets/iteration-2/icons/3.svg" alt="" />
                            <span>Burger</span>
                        </a>
                    </li>

                    <li className="category-item">
                        <a href="#" className="category-link">
                            <img src="/assets/iteration-2/icons/4.svg" alt="" />
                            <span>Kızartmalar</span>
                        </a>
                    </li>

                    <li className="category-item">
                        <a href="#" className="category-link">
                            <img src="/assets/iteration-2/icons/5.svg" alt="" />
                            <span>Fast food</span>
                        </a>
                    </li>

                    <li className="category-item">
                        <a href="#" className="category-link">
                            <img src="/assets/iteration-2/icons/6.svg" alt="" />
                            <span>Gazlı İçecek</span>
                        </a>
                    </li>
                </ul>
            </nav>

            <section className="cta-section">
                <div className="cta-card-wrapper1">
                    <p>Özel<br />Lezzetus</p>
                    <p>Position: Absolute Acı Burger</p>
                    <button
                        className="button"
                        onClick={onStartOrder}
                    >SİPARİŞ VER</button>
                </div>

                <div className="cta-right">
                    <div className="cta-card-wrapper2">
                        <p>Hackathlon<br />Burger Menu</p>
                        <button
                            className="button"
                            onClick={onStartOrder}
                        >SİPARİŞ VER</button>
                    </div>

                    <div className="cta-card-wrapper3">
                        <p>
                            <span>Çoooook </span>
                            <span>hızlı<br />npm gibi kurye</span>
                        </p>
                        <button
                            className="button"
                            onClick={onStartOrder}
                        >SİPARİŞ VER</button>
                    </div>
                </div>
            </section>

            <section className="mid-text">
                <p>en çok paketlenen menüler</p>
                <p>Acıktıran Kodlara Doyuran Lezzetler</p>
            </section>

            <nav className="category2-nav">
                <ul className="category2-list">
                    <li className="category2-item">
                        <a href="#" className="category2-link">
                            <img src="/assets/iteration-2/icons/1.svg" alt="" />
                            <span>Ramen</span>
                        </a>
                    </li>

                    <li className="category2-item category2-item-pizza">
                        <a href="#" className="category2-link">
                            <img src="/assets/iteration-2/icons/2.svg" alt="" />
                            <span className="text-pizza">Pizza</span>
                        </a>
                    </li>

                    <li className="category2-item">
                        <a href="#" className="category2-link">
                            <img src="/assets/iteration-2/icons/3.svg" alt="" />
                            <span>Burger</span>
                        </a>
                    </li>

                    <li className="category2-item">
                        <a href="#" className="category2-link">
                            <img src="/assets/iteration-2/icons/4.svg" alt="" />
                            <span>French fries</span>
                        </a>
                    </li>

                    <li className="category2-item">
                        <a href="#" className="category2-link">
                            <img src="/assets/iteration-2/icons/5.svg" alt="" />
                            <span>Fast food</span>
                        </a>
                    </li>

                    <li className="category2-item">
                        <a href="#" className="category2-link">
                            <img src="/assets/iteration-2/icons/6.svg" alt="" />
                            <span>Soft drinks</span>
                        </a>
                    </li>
                </ul>
            </nav>

            <section className="menu-container">
                <div className="best-seller">
                    <div>
                        <img className="img" src="/assets/iteration-2/pictures/food-1.png" alt="" />
                    </div>

                    <div className="menu-alt">
                        <div className="menu-text">
                            <h3>Terminal Pizza</h3>
                        </div>

                        <div className="menu-puan">
                            <span>4.9</span>
                            <span>(200)</span>
                            <span className="money">60₺</span>
                        </div>
                    </div>
                </div>

                <div className="best-seller">
                    <div>
                        <img className="img" src="/assets/iteration-2/pictures/food-2.png" alt="" />
                    </div>

                    <div className="menu-alt">
                        <div className="menu-text">
                            <h3>Position Absolute Acı Pizza</h3>
                        </div>

                        <div className="menu-puan">
                            <span>4.9</span>
                            <span>(200)</span>
                            <span className="money">60₺</span>
                        </div>
                    </div>
                </div>

                <div className="best-seller">
                    <div>
                        <img className="img" src="/assets/iteration-2/pictures/food-3.png" alt="" />
                    </div>

                    <div className="menu-alt">
                        <div className="menu-text">
                            <h3>useEffect Tavuklu Burger</h3>
                        </div>

                        <div className="menu-puan">
                            <span>4.9</span>
                            <span>(200)</span>
                            <span className="money">60₺</span>
                        </div>
                    </div>
                </div>
            </section>

            <footer>
                <div className="footer-main">
                    <div className="footer-main-left">
                        <h3 className="footer-header1">
                            Teknolojik
                            <br />
                            Yemekler
                        </h3>

                        <ul className="contact-list">
                            <li>
                                <img src="/assets/iteration-2/footer/icons/icon-1.png" alt="" />
                                <span>
                                    341 Londonderry Road,
                                    <br />
                                    Istanbul Türkiye
                                </span>
                            </li>

                            <li>
                                <img src="/assets/iteration-2/footer/icons/icon-2.png" alt="" />
                                <span>Aciktim@teknolojikyemekler.com</span>
                            </li>

                            <li>
                                <img src="/assets/iteration-2/footer/icons/icon-3.png" alt="" />
                                <span>+90 216 123 45 67</span>
                            </li>
                        </ul>
                    </div>

                    <div className="footer-main-mid">
                        <h5 className="footer-header2">Hot Menu</h5>

                        <ul className="footer-mid-list">
                            <li><p>Terminal Pizza</p></li>
                            <li><p>5 Kişilik Hackathlon Pizza</p></li>
                            <li><p>useEffect Tavuklu Pizza</p></li>
                            <li><p>Beyaz Console Frosty</p></li>
                            <li><p>Testler Geçti Mutlu Burger</p></li>
                            <li><p>Position Absolute Acı Burger</p></li>
                        </ul>
                    </div>

                    <div className="footer-main-right">
                        <h5 className="footer-header3">Instagram</h5>

                        <img className="instagram" src="/assets/iteration-2/footer/insta/li-0.png" alt="" />
                        <img className="instagram" src="/assets/iteration-2/footer/insta/li-1.png" alt="" />
                        <img className="instagram" src="/assets/iteration-2/footer/insta/li-2.png" alt="" />
                        <img className="instagram" src="/assets/iteration-2/footer/insta/li-3.png" alt="" />
                        <img className="instagram" src="/assets/iteration-2/footer/insta/li-4.png" alt="" />
                        <img className="instagram" src="/assets/iteration-2/footer/insta/li-5.png" alt="" />
                    </div>
                </div>

                <div className="footer-bottom">
                    <div className="footer-bottom-container">
                        <p>&copy; 2023 Teknolojik Yemekler.</p>

                        <svg
                            className="x-svg"
                            width="18"
                            height="18"
                            viewBox="0 0 18 18"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            <path
                                d="M16.1497 5.33381C16.1612 5.4937 16.1612 5.65363 16.1612 5.81352C16.1612 10.6904 12.4493 16.3097 5.66497 16.3097C3.57486 16.3097 1.63325 15.7043 0 14.6536C0.296965 14.6879 0.582469 14.6993 0.890859 14.6993C2.61545 14.6993 4.20303 14.1168 5.4708 13.1232C3.84898 13.0889 2.48984 12.0267 2.02155 10.5648C2.25 10.599 2.47841 10.6219 2.71828 10.6219C3.04949 10.6219 3.38073 10.5762 3.68909 10.4963C1.99874 10.1536 0.730934 8.66884 0.730934 6.8757V6.83003C1.22203 7.10414 1.79314 7.27546 2.39843 7.29827C1.40477 6.63582 0.753785 5.50513 0.753785 4.22593C0.753785 3.54067 0.936492 2.9125 1.25631 2.36427C3.0723 4.60284 5.80201 6.06475 8.86289 6.22467C8.8058 5.95056 8.77152 5.66505 8.77152 5.37952C8.77152 3.3465 10.4162 1.69043 12.4606 1.69043C13.5228 1.69043 14.4822 2.13586 15.156 2.8554C15.9898 2.69551 16.7893 2.38712 17.4974 1.96454C17.2233 2.82116 16.6408 3.5407 15.8756 3.99752C16.618 3.91761 17.3375 3.71198 17.9999 3.42648C17.4975 4.15741 16.8693 4.8084 16.1497 5.33381Z"
                                fill="white"
                            />
                        </svg>
                    </div>
                </div>
            </footer>
        </>
    );
}