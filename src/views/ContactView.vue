<script setup lang="ts">
    import ContactForm from '@/components/contact/ContactForm.vue';
    import { useStore } from '@/stores/store';

    const store = useStore();
</script>

<template>
    <MainContainer>
        <ContentContainer>
            <!--Banner-->
            <SubpageBanner title="Contact" />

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
                <table :class='"table table-striped table-bordered table" + store.setDarkStyle'>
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

            <ContactForm />
        </ContentContainer>
    </MainContainer>

    <Footer />
</template>

<style scoped>
.contact-heading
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
</style>