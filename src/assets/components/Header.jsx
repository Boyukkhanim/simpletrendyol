import { Component } from 'react'
import logo from '../images/logo.svg';
import gitarAkustik from '../images/gitarAkustik.jpg';
import piano from '../images/piano.avif';
import { Button } from 'bootstrap/dist/js/bootstrap.bundle';

class Header extends Component {
    constructor(props) {
        super(props);
        this.state = {
            countGitar: 1,
            countPiano: 1,
            priceGitar: 75,
            pricePiano: 800,
        }
    }
    incrementGitar = () => {
        this.setState(prev => ({
            countGitar: prev.countGitar + 1
        }))
    }

    decrementGitar = () => {
        if (this.state.countGitar > 0) {
            this.setState(prev => ({
                countGitar: prev.countGitar - 1
            }))
        }
    }

    incrementPiano = () => {
        this.setState(prev => ({
            countPiano: prev.countPiano + 1
        }))
    }

    decrementPiano = () => {
        if (this.state.countPiano > 0) {
            this.setState(prev => ({
                countPiano: prev.countPiano - 1
            }))
        }
    }
    render() {
        return (
            <div>
                <nav className="navbar navbar-light bg-light ">
                    <div className="container">
                        <a className="navbar-brand" href="#">
                            <img src={logo} alt="logo" width="160" height="160" />
                        </a>
                        <div className='search-box'>
                            <input type="text" placeholder='Aradığınız ürün, kategori veya markayı yazınız' />
                            <i className="fa-solid fa-magnifying-glass"></i>
                        </div>
                        <ul className='choose'>
                            <li>
                                <i class="fa-solid fa-user"></i>
                                &nbsp;
                                Giriş Yap
                            </li>
                            <li>
                                <i class="fa-solid fa-heart"></i>
                                &nbsp;
                                Favorilerim
                            </li>
                            <li>
                                <i class="fa-solid fa-cart-shopping"></i>
                                &nbsp;
                                Sepetim
                            </li>
                        </ul>
                    </div>
                </nav>
                <div className="container">
                    <div className="bar">
                        <p>Səbətim (1 məhsul)</p>
                    </div>
                </div>
                <div className="container">
                    <div className="row">
                        <div className='col-12 col-md-9'>
                            <div className="row">
                                <div className='col-12 col-md-2'>
                                    <img src={gitarAkustik} alt="Gitar" width="100" height="100" />
                                </div>
                                <div className='col-12 col-md-10'>
                                    <p>Midex Ukx-233bkt Siyah Concert Ukulele (TUNER ASKI ÇANTA YEDEK TEL METOD PENA)</p>
                                    <p>Təxmini Karqoya Təhvil: 1 gün içində</p>
                                    <div className="add">
                                        <button onClick={this.decrementGitar} disabled={this.state.countGitar === 0}>-</button>
                                        &nbsp;
                                        <h5>{this.state.countGitar}</h5>
                                        &nbsp;
                                        <button onClick={this.incrementGitar}>+</button>
                                        <h3>Toplam: {this.state.countGitar * this.state.priceGitar}</h3>
                                    </div>
                                </div>
                            </div>
                            <div className="row mt-5">
                                <div className='col-12 col-md-2'>
                                    <img src={piano} alt="Gitar" width="100" height="100" />
                                </div>
                                <div className='col-12 col-md-10'>
                                    <p>LEGO Ideas 21323 Grand Piano (kuyruklu Piyano)</p>
                                    <p>Təxmini Karqoya Təhvil: 1 gün içində</p>
                                    <div className="add">
                                        <button onClick={this.decrementPiano} disabled={this.state.countPiano === 0}>-</button>
                                        &nbsp;
                                        <h5>{this.state.countPiano}</h5>
                                        &nbsp;
                                        <button onClick={this.incrementPiano}>+</button>
                                        <h3>Toplam: {this.state.countPiano * this.state.pricePiano}</h3>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className='col-12 col-md-3'>
                            <h2>
                                Cəmi Məhsul: &nbsp;
                                {(this.state.countGitar * this.state.priceGitar) +
                                    (this.state.countPiano * this.state.pricePiano)} ₼
                            </h2>
                        </div>
                    </div>
                </div>
            </div>
        )
    }
}

export default Header