function Home(){

    return(

        <div>
            <h1 style={ {color: 'red', fontWeight: 'bold', fontSize: '30px'}}>Welcome to Our ShopHive</h1>

            <img src="images/perfume1.png" alt="" style={{width: '300px', height: '200px', marginRight: '10px'}}/>
            <img src="images/perfume3.png" alt="" style={{width: '300px', height: '200px', marginRight: '10px'}}/>
            <img src="images/perfume4.png" alt="" style={{width: '300px', height: '200px', marginRight: '10px'}}/>


            <p>Welcome to ShopHive, your one-stop destination for quality products at affordable prices. We are committed to making your shopping experience simple, convenient, and enjoyable. Explore our wide range of products, discover amazing deals, and find everything you need in one place. Shop with confidence, enjoy great value, and let ShopHive make every shopping experience worthwhile! 🛍️</p>
            
            <button className="btn btn-primary">Shop Now</button>


        </div>

    );
}

export default Home;