import 'bootstrap/dist/css/bootstrap.min.css';
import './OrderForm.css';
import { Button, Form, FormGroup, Label, Input, FormFeedback } from 'reactstrap';
import { useEffect, useState } from 'react';
import axios from 'axios';


export default function OrderForm({ onSuccess, onCancel, handleOrderSummary }) {
    const addPrice = 5;
    const pizzaPrice = 85.50;
    const errorObject = {
        name: "İsim en az 3 karakter olmalıdır!",
        pizzaSize: "Lütfen bir boyut seçiniz!",
        dough: "Lütfen hamur kalınlığı seçiniz!",
        materialsMuch: "En fazla 10 ek malzeme seçebilirsiniz!",
        materialsless: "En az 4 malzeme seçmelisiniz!",
    }
    let initialForm = {
        pizzaSize: "",
        dough: "",
        materials: [],
        counter: 1,
        name: "",
        orderNote: "",
        price: 0,
    }
    let initialError = {
        name: "",
        pizzaSize: "Lütfen bir boyut seçiniz!",
        dough: "Lütfen hamur kalınlığı seçiniz!",
        materials: "En az 4 malzeme seçmelisiniz!",
    };
    const ingredients = [
        "Pepperoni",
        "Sosis",
        "Kanada Jambonu",
        "Tavuk Izgara",
        "Soğan",
        "Domates",
        "Mısır",
        "Sucuk",
        "Jalapeno",
        "Sarımsak",
        "Biber",
        "Siyah Zeytin",
        "Ananas",
        "Kabak",
    ];
    const [formData, setFormData] = useState(initialForm);
    const [error, setError] = useState(initialError);
    const [visibleError, setVisibleError] = useState("");
    useEffect(() => {
        error.materials ? setVisibleError(error.materials) : setTimeout(() => {
            setVisibleError("");
        }, 500);
    }, [error.materials])

    const handleChange = (event) => {
        const { value, type, name, checked } = event.target;
        if (type === "checkbox") {
            const uptadedMetarials = checked ? [...formData.materials, name] : formData.materials.filter((meterial) => (meterial !== name));
            setFormData({ ...formData, materials: uptadedMetarials });
            if (uptadedMetarials.length < 4) {
                setError({ ...error, materials: errorObject.materialsless });
            } else if (uptadedMetarials.length > 10) {
                setError({ ...error, materials: errorObject.materialsMuch });
            } else {
                setError({ ...error, materials: "" });
            }
        } else {
            let errorMessage = "";
            if (name === "name") {
                errorMessage = value.trim().length > 0 && value.trim().length < 3 ? errorObject.name : "";
            } else if (name === "pizzaSize" || name === "dough") {
                errorMessage = value === "" ? errorObject[name] : "";
            }
            setError({ ...error, [name]: errorMessage });
            setFormData({ ...formData, [name]: value });
        }
    }
    const handleSubmit = (event) => {
        event.preventDefault();
        if (isFormInvalid) {
            return;
        }
        console.log("Sipariş başarıyla gönderiliyor", formData);
        axios.post("https://jsonplaceholder.typicode.com/posts", formData)
            .then(response => {
                console.log("Siparişiniz başarıyla gönderildi", response.data);
                const summary = {
                    ...formData, price: totalPrice, selectionsPrice: selectionsPrice
                }
                handleOrderSummary(summary);
                onSuccess();
            })
            .catch(error => {
                console.log("Sipariş gönderilirken hata oluştu.", error);
                onCancel();
            })
    }
    const handleIncrement = () => {
        setFormData({ ...formData, counter: formData.counter + 1 })
    }
    const handleDecrement = () => {
        if (formData.counter > 1) { setFormData({ ...formData, counter: formData.counter - 1 }) }

    }
    const selectionsPrice = formData.materials.length * addPrice * formData.counter;
    const totalPrice = selectionsPrice + (pizzaPrice * formData.counter);
    const isFormInvalid =
        formData.name.trim().length < 3 ||
        formData.pizzaSize === "" ||
        formData.dough === "" ||
        formData.materials.length < 4 ||
        formData.materials.length > 10 ||
        error.name !== "" ||
        error.pizzaSize !== "" ||
        error.dough !== "" ||
        error.materials !== "";
    return (
        <>
            <div className='order-page'>
                <header className="header">
                    <div className="logo">
                        <img src="/images/iteration-1-images/logo.svg" alt="Teknolojik Yemekler" />
                    </div>
                    <div className="nav-container">
                        <nav>
                            <ul>
                                <li className='non-active-page'><a href="/">Anasayfa-</a></li>
                                <li className='active-page'><a href="/">SiparişOluştur</a></li>
                            </ul>
                        </nav>
                    </div>

                </header >

                <div className="order-container">
                    <h2 className='pizza-title title'>Position Absolute Acı Pizza</h2>
                    <div className='puan-container'>
                        <span className='money'>85.50₺</span>
                        <div className='puan'>
                            <span>4.9</span>
                            <span>(200)</span>
                        </div>
                    </div>
                    <p className='pizza-description'>Frontent Dev olarak hala position:absolute kullanıyorsan bu çok acı pizza tam sana göre. Pizza, domates, peynir ve genellikle çeşitli diğer malzemelerle kaplanmış, daha sonra geleneksel olarak odun ateşinde bir fırında yüksek sıcaklıkta pişirilen, genellikle yuvarlak, düzleştirilmiş mayalı buğday bazlı hamurdan oluşan İtalyan kökenli lezzetli bir yemektir. . Küçük bir pizzaya bazen pizzetta denir.</p>
                    <Form
                        onSubmit={handleSubmit}
                        className='form'>
                        <div className='size-dough-select'>
                            <div
                                className={`size-container ${error.pizzaSize ? 'order-input-error' : 'order-input-success'}`}>
                                <FormGroup>
                                    <Label className='selector-name'> Boyut Seç<span style={{ color: 'red' }}>*</span></Label>
                                </FormGroup>
                                {["Küçük", "Orta", "Büyük"].map(size =>
                                (<FormGroup key={size}>
                                    <Label>
                                        <Input
                                            type='radio'
                                            name='pizzaSize'
                                            value={size}
                                            checked={formData.pizzaSize === size}
                                            onChange={handleChange}
                                        ></Input>
                                        {size}
                                    </Label>
                                </FormGroup>)
                                )}

                                {error.pizzaSize && <span className='error'>{error.pizzaSize}</span>}
                            </div>
                            <div className='dough-select'>
                                <FormGroup>
                                    <Label className='selector-name'> Hamur Seç<span style={{ color: 'red' }}>*</span></Label>
                                </FormGroup>
                                <FormGroup>
                                    <Label htmlFor='dough'>
                                        <Input
                                            id="dough"
                                            name="dough"
                                            type='select'
                                            value={formData.dough}
                                            onChange={handleChange}
                                            invalid={error.dough !== ""}
                                        >
                                            <option value="" disabled hidden
                                            >Hamur Kalınlığı</option>
                                            <option value="ince"
                                            >İnce</option>
                                            <option value="standart"
                                            >standart</option>
                                            <option value="kalın"
                                            >kalın</option>
                                        </Input>
                                        <FormFeedback>{error.dough}</FormFeedback>
                                    </Label>
                                </FormGroup>
                            </div>
                        </div>
                        <FormGroup>
                            <div className='additional-materials-title'><h3>Ek Malzemeler</h3><p>En az 4 en fazla 10 malzeme seçebilirsiniz. 5₺</p></div>
                        </FormGroup>
                        <div
                            className={`additional-materials-grid ${error.materials ? 'order-input-error' : 'order-input-success'}`}>
                            {ingredients.map(ingredient => (

                                <label

                                    htmlFor={ingredient} className='order-material-checkbox'>

                                    <input
                                        type='checkbox' id={ingredient} name={ingredient}
                                        checked={formData.materials.includes(ingredient)}
                                        onChange={handleChange}
                                    />

                                    <span className='order-material-check'></span>
                                    {ingredient}
                                </label>

                            ))}
                        </div>
                        {visibleError && (
                            <span className={`error-message ${error.materials ? 'show' : 'hide'}`}>
                                {visibleError}
                            </span>
                        )}
                        <div className="name">
                            <label htmlFor="name" className="form-label-custom">İsminiz</label>
                            <Input
                                type="text"
                                id="name"
                                name="name"
                                style={{ height: "56px" }}
                                placeholder="Lütfen adınızı giriniz (En az 3 karakter)"
                                className="name-input"
                                value={formData.name}
                                onChange={handleChange}
                                invalid={error.name !== ""}
                            />
                            <FormFeedback>{error.name}</FormFeedback>
                        </div>
                        <FormGroup className="order-note-container">
                            <Label htmlFor="orderNote" className="order-note-title">
                                Sipariş Notu
                            </Label>
                            <Input
                                style={{ resize: "none", height: "56px", paddingTop: "15px" }}
                                className="textarea"
                                type="textarea"
                                rows="2"
                                id="orderNote"
                                name="orderNote"
                                placeholder="Siparişine eklemek istediğin bir not var mı?"
                                value={formData.orderNote}
                                onChange={handleChange}
                            />
                        </FormGroup>
                        <hr className="dashed-line" />
                        <div className='order-end-container'>

                            <div className='counter-container'>
                                <button
                                    type='button'
                                    className='left-button'
                                    onClick={handleDecrement}
                                    disabled={formData.counter <= 1}
                                >-</button>
                                <span className='sayac'>{formData.counter}</span>
                                <button
                                    type='button'
                                    className='right-button'
                                    onClick={handleIncrement}
                                >+</button>
                            </div>

                            <div className='result-card'>
                                <h2 className='order-title'>Sipariş Toplamı</h2>
                                <span>Seçimler</span>
                                <span>{`${selectionsPrice.toFixed(2)}₺`}</span>
                                <span>Toplam</span>
                                <span>{`${totalPrice.toFixed(2)}₺`}</span>
                            </div>

                            <button
                                type='submit'
                                className='order-button'
                                disabled={isFormInvalid}
                            >Sipariş Ver</button>
                        </div>
                    </Form>

                </div>
            </div>
        </>
    )
}

