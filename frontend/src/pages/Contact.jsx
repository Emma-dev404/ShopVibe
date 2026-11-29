import './Contact.css';

function Contact() {

    return (
        
        <div>
            <h1 >Contact Us</h1>

            <p>Have questions or feedback? We'd love to hear from you!</p>


            <table className="table table-bordered">
                <tr className=" ">
                    <th>Name</th>
                    <th>Email</th>
                    <th>Phone</th>
                    <th>Accommodation</th>
                    <th>Payment</th>
                </tr>
                <tr>
                    <td>John Doe</td>
                    <td>john.doe@example.com</td>
                    <td>+1 (555) 123-4567</td>
                    <td>Hotel XYZ</td>
                    <td>Credit Card</td>
                </tr>
                <tr>
                    <td>Jane Smith</td>
                    <td>jane.smith@example.com</td>
                    <td>+1 (555) 987-6543</td>
                    <td>Resort ABC</td>
                    <td>PayPal</td>
                </tr>
                <tr>
                    <td>Michael Johnson</td>
                    <td>michael.johnson@example.com</td>
                    <td>+1 (555) 555-5555</td>
                    <td>Apartment DEF</td>
                    <td>Bank Transfer</td>
                </tr>
                <tr>
                    <td>Emily Davis</td>
                    <td>emily.davis@example.com</td>
                    <td>+1 (555) 111-2222</td>
                    <td>Hostel GHI</td>
                    <td>Cash</td>
                </tr>
            </table>




        </div>

    );
}

export default Contact;