<script setup lang="ts">
    import { ref } from 'vue';

    const formName = ref();
    const formEmail = ref();
    const formCheck = ref();

    function validateForm()
    {
        const name = formName.value.value;
        const email = formEmail.value.value;
        const check = formCheck.value.checked;

        console.log(name);

        const msg = ref("");

        if (name === "")  { msg.value += "You must enter a name\n"; }
        if (email === "") { msg.value += "You must enter an e-mail address.\n"; }
        if (!check)       { msg.value += "You must agree to the processing of your data"; }
    
        if (msg.value !== "")
        {
            alert(msg.value);

            return false;
        }

        return true;
    }

    function test()
    {
        console.log("Test");
    }
</script>

<template>
    <main>
            <div class="container-fluid main-container">
                <div class="container-fluid col-sm-12 col-lg-11 content-container">
                    <!--Banner-->
                    <div class="container-fluid contact-banner">
                        <h1>
                            Contact
                        </h1>
                    </div>
                    <hr>

                    <!--Main content-->
                    <p class="contact-heading">
                        Thanks for checking out my website!<br>
                        Wanna get in touch with me? Here's some contacts for ya:
                    </p>
                    <p class="contact-info">
                        <strong>My phone number: </strong><a href="tel:0123456789">0123 456 789</a><br>
                        <strong>My e-mail address: </strong><a href="mailto:TotallyReal@mail.yup">TotallyReal@mail.yup</a>
                    </p>
                    <br>

                    <p class="table-header">
                        Please keep to these times when contacting me, I'll only pick up calls or reply to e-mails then!
                    </p>
                    <!--Table-->
                    <div class="container-fluid col-sm-12 col-lg-6">
                        <table class="table table-striped table-bordered">
                            <thead>
                                <tr>
                                    <th scope="col">Day</th>
                                    <th scope="col">Calls</th>
                                    <th scope="email">E-mails</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <th scope="row">Monday</th>
                                    <td>10:00 - 13:00</td>
                                    <td>10:00 - 15:00</td>
                                </tr>
                                <tr>
                                    <th scope="row">Tuesday</th>
                                    <td>10:00 - 13:00</td>
                                    <td>9:00 - 15:00</td>
                                </tr>
                                <tr>
                                    <th scope="row">Wednesday</th>
                                    <td>9:00 - 13:00</td>
                                    <td>9:00 - 15:00</td>
                                </tr>
                                <tr>
                                    <th scope="row">Thursday</th>
                                    <td>10:00 - 13:00</td>
                                    <td>9:00 - 16:00</td>
                                </tr>
                                <tr>
                                    <th scope="row">Friday</th>
                                    <td>9:00 - 13:00</td>
                                    <td>9:00 - 16:00</td>
                                </tr>
                                <tr>
                                    <th scope="row">Saturday</th>
                                    <td>-</td>
                                    <td>-</td>
                                </tr>
                                <tr>
                                    <th scope="row">Sunday</th>
                                    <td>-</td>
                                    <td>-</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                    <hr>

                    <p class="form-heading">
                        While I have you here...<br>
                    </p>             
                    
                    <!--Form-->
                    <div class="container-fluid col-md-6 col-sm-12">
                        <h2>Wanna sign up for my (totally real) newsletter?</h2>
                        <form name="contact-form" action="" @submit="validateForm()">
                            <div class="mb-3">
                                <label for="name" class="form-label">Your name:</label>
                                <input type="text" class="form-control" id="name" name="name" ref="formName" placeholder="Enter your name here">
                            </div>
                            <div class="mb-3">
                                <label for="mail" class="form-label">Your e-mail:</label>
                                <input type="eail" class="form-control" id="mail" name="email" ref="formEmail" placeholder="Enter your e-mail address here">
                            </div>
                            <div class="mb-3">
                            <label for="note" class="form-label">Got any special instructions for me?</label>
                            <textarea class="form-control" id="note" rows="5" placeholder="Enter any and all notes here"></textarea>
                        </div>
                        <div class="mb-3 form-check">
                            <input type="checkbox" class="form-check-input" id="check" name="check" ref="formCheck">
                            <label for="check" class="form-check-label">I agree to the processing of my data</label>
                        </div>
                        <button type="submit" class="btn form-button">Sign me up!</button>
                        </form>
                    </div>
                </div>
            </div>
        </main>

        <footer>
            <!--Information about the current page-->
            <div class="container-fluid text-center">
                <div class="row justify-content-center">
                    <div class="col-sm-12 col-lg-2 py-3">
                        <p>
                            This website was made as the final project for my web languages class.
                        </p>
                    </div>
                    <div class="col-sm-12 col-lg-2 py-3">
                        <p>
                            The current page you are on contains contact information and a form to fill out.
                        </p>
                    </div>
                    <div class="col-sm-12 col-lg-2 py-3">
                        <p>
                            It was made with a combination of HTML, CSS, JavaScript, and the Bootstrap framework.
                        </p>
                    </div>
                </div>
            </div>

            <!--Copyright-->
            <p class="copyright">
                © Filip Nagy 2025
            </p>
        </footer>
</template>

<style scoped>
.main-container
{
  position: relative;
  width: 100%;
  background-color: #E5E5E5;
  padding: 0px;
  top: 84px;
}

.content-container
{
  background-color: white;
}

.contact-banner
{
    align-content: center;
    width: 100%;
    height: 250px;
}

h1
{
    font-size: 90px;
    text-align: center;
}

.contact-heading, .form-heading
{
    text-align: center;
    font-size: 30px;
    margin-bottom: 0px;
}

.contact-info
{
    text-align: center;
    font-size: 30px;
    margin-bottom: 75px;
}

.table-header
{
    text-align: center;
    font-size: 30px;
}

table
{
    text-align: center;
    font-size: 25px;
}

h2
{
    font-size: 45px;
    font-weight: bold;
    text-align: center;
}

form
{
    height: 45rem;
}

.form-label
{
    font-size: 40px;
}

#name, #mail, #note
{
    font-size: 20px;
    resize: none;
}

#check
{
    width: 25px;
    height: 25px;
}

.form-check-label
{
    margin-left: 10px;
    font-size: 25px;
}

.form-button
{
    background-color: #B30000;
    font-size: 25px;
}

.form-button:hover
{
    background-color: #480000;
    color: white;
}

.thanks-subtitle
{
    font-size: 45px;
    font-weight: normal;
    text-align: center;
}

.thanks-containers
{
    height: 709px;
}

.thanks-footer
{
    position: absolute;
    bottom: 0px;
}

footer
{
  background-color: #B30000;
  font-size: 20px;
  position: relative;
  width: 100%;
  bottom: 0%;
  margin-top: 84px;
}

.copyright
{
  text-align: center;
  font-size: 35px;
  margin-bottom: 0px;
}
</style>