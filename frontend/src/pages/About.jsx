function About() {

    const headingStyle = {
        color: 'blue',
        fontSize: '30px',
        fontWeight: 'bold',

    }

    const paragraphStyle = {
        fontstyle: 'italic',
    }

    const imageStyle = {
        width: '300px',
        height: '200px',
        borderRadius: '10px',
    }





    return (
        
        <div>
            <h1 style={headingStyle}>About ShopHive</h1>

            <p style={paragraphStyle}>Welcome to ShopHive! We are a team of passionate individuals dedicated to providing you with the best shopping experience. Our mission is to make quality products accessible and affordable for everyone.</p>

            <img src="images/perfume2.png" alt=" " style={imageStyle}/>

        </div>
        
    );
}

export default About;