function Upload(){

    const handleSubmit = async (e) => {

    e.preventDefault();

    const formData = new FormData(e.target);

    const response = await fetch('http://127.0.0.1:8000/upload/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(Object.fromEntries(formData))
    });

    const result = await response.json();

    alert(result.message);
    e.target.reset();

    };


    return(

        <div>
            <h1>Upload Products</h1>
            <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Dolores, corporis magnam saepe sapiente ex itaque architecto quod aperiam natus doloremque sequi cupiditate repellendus sit numquam facilis, distinctio maiores optio id.</p>

            <form action="" onSubmit={handleSubmit}>

                <div className="mb-5">
                    <label htmlFor="name" classname="form-label">Product Name</label>
                    <input type="text" name="name" id="name" classname="form-control" placeholder="Enter name" required />
                </div>

                <div className="mb-5">
                    <label htmlFor="quantity" classname="form-label">Quantity</label>
                    <input type="number" name="quantity" id="quantity" classname="form-control" placeholder="e.g 2 " required />
                </div>

                <div className="mb-5">
                    <label htmlFor="price" classname="form-label">Price</label>
                    <input type="number" name="price" id="price" classname="form-control" placeholder="e.g 500" required />
                </div>

                <div className="mb-5">
                    <label htmlFor="description" classname="form-label">Product Description</label>
                    <textarea name="" id="description" className="form-control" cols="30" rows="30"></textarea>
                </div>

                <button type="submit" className="btn btn-primary">Upload Product</button>


            </form>


        </div>
    );




}

export default Upload;