import './Success.css';
import { motion } from "framer-motion";

const containerVariants = {
    hidden: {},
    visible: {
        transition: {
            staggerChildren: 0.08,
        },
    },
};

const itemVariants = {
    hidden: {
        opacity: 0,
        y: 10,
        scale: 0.96,
    },
    visible: {
        opacity: 1,
        y: 0,
        scale: 1,
    },
};

export default function Success({ orderSummary, onStartOrder }) {

    return (
        <motion.div
            className='success-page'
            initial="hidden"
            animate="visible"
            variants={containerVariants}
        >
            <header className="success-header">
                <motion.img
                    variants={itemVariants}
                    className='logo' src="/images/iteration-1-images/logo.svg" alt="Teknolojik Yemekler" />
                <motion.h1
                    className='success-title'
                    variants={itemVariants}
                >TEBRİKLER!</motion.h1>
                <motion.p
                    className='success-text'
                    variants={itemVariants}
                >SİPARİŞİNİZ ALINDI!</motion.p>
            </header>
            <main className="success-content">
                <motion.div
                    className='order-summary-card'
                    variants={itemVariants}
                >
                    <section className='success-card-title'>
                        <h2 className='success-card-title'>Sipariş Özeti</h2>
                    </section>
                    <section className='order-details'>
                        <span>Boyut</span>
                        <span>{orderSummary.pizzaSize}</span>
                        <span>Hamur</span>
                        <span>{orderSummary.dough}</span>
                        <span>Adet</span>
                        <span>{orderSummary.counter}</span>
                    </section>
                    <section className='topping-list'>
                        <h3 className='success-add-meterials-title'>Ek Malzemeler</h3>
                        {orderSummary.materials.map((material, index) => <span className='topping-item' key={index}>{material}</span>)}
                    </section>
                    <section className='order-note'>
                        <h3 className='success-order-note-title'>Sipariş Notu</h3>
                        <p>{orderSummary.orderNote}</p>
                    </section>
                    <section className='price-summary'>
                        <h3 className='succes-price-title'>Sipariş Toplamı</h3>
                        <span>Seçimler</span>
                        <span>{orderSummary.selectionsPrice}₺</span>
                        <span>Toplam</span>
                        <span className='success-total-price'>{orderSummary.price}₺</span>
                    </section>
                </motion.div>
                <motion.button
                    className='home-button'
                    variants={itemVariants}
                    onClick={onStartOrder}
                >Ana Sayfaya Dön</motion.button>
            </main>
        </motion.div>
    );
}