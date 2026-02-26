function Home() {
    return (
        <main>
            <nav>
                <div>
                    <h1>Horizon Courts</h1>
                </div>
                <div className="anchor">
                    <button>
                        <a href="#about-section" >About Us</a>
                    </button>
                    <a href="#services-section">Services</a>
                    <a href="#">Coaches</a>
                    <a href="#">Events</a>
                    <a href="#">Contact</a>
                </div>
                <div>
                    <button>
                        <h4>Book now <i class="ri-arrow-right-up-long-line"></i></h4>
                    </button>
                </div>
            </nav>
            <div className="Home">
                <div className="inner">
                    <h1>Unleash Your Inner Champion Today.</h1>
                    <h1 className="pl">All In One Place.</h1>
                    <h3>Join the ultimate tennis experience - where passion meets performance,</h3>
                    <h3>and every swing brings you closer to victory.</h3>
                    <button>Start your own journey</button>
                </div>
                <div className="glass">
                    <div className="training-banner">

                        <div className="text-section">
                            <h2>Train with real professionals.<br />Get the real results.</h2>
                        </div>

                        <div className="avatar-glass-box">
                            <img src="https://i.pravatar.cc/150?img=11" alt="pro1" />
                            <img src="https://i.pravatar.cc/150?img=12" alt="pro2" />
                            <img src="https://i.pravatar.cc/150?img=13" alt="pro3" />
                        </div>

                    </div>
                    <div className="social">
                        <a href="https://www.instagram.com/cod_eandcoffee/" target="blank">Instagram <i class="ri-arrow-right-up-long-line"></i></a>
                        <a href="https://www.linkedin.com/in/sujay-singh-/" target="blank">LinkedIn <i class="ri-arrow-right-up-long-line"></i></a>
                        <a href="https://github.com/Sujay-04" target="blank">Github <i class="ri-arrow-right-up-long-line"></i></a>
                    </div>
                </div>
            </div>
        </main>
    )
}

export default Home