<script setup lang="ts">
    import { ref } from 'vue';
    import { useRouter } from 'vue-router';
    import { useStore } from '@/stores/store';

    const router = useRouter();
    const store = useStore();

    const formName = ref();
    const formEmail = ref();
    const formCheck = ref();

    const name = ref("");
    const email = ref("");
    const check = ref(false);

    function validateForm()
    {
        /*const name = formName.value.value;
        const email = formEmail.value.value;
        const check = formCheck.value.checked;*/

        console.log(name);

        const msg = ref("");

        if (name.value === "")  { msg.value += "You must enter a name\n"; }
        if (email.value === "") { msg.value += "You must enter an e-mail address.\n"; }
        if (!check.value)       { msg.value += "You must agree to the processing of your data"; }
    
        if (msg.value !== "")
        {
            alert(msg.value);

            return false;
        }

        router.push("/thankYou");

        return true;
    }
</script>

<template>
    <p class="form-heading">
        While I have you here...<br>
    </p>

    <div class="container-fluid col-md-6 col-sm-12">
        <h2>Wanna sign up for my (totally real) newsletter?</h2>
        <form name="contact-form" @submit.stop.prevent="validateForm()">
            <div class="mb-3">
                <label for="name" class="form-label">Your name:</label>
                <input type="text" :class='"form-control input" + store.setDarkStyle' id="name" name="name" v-model="name" placeholder="Enter your name here">
            </div>
            <div class="mb-3">
                <label for="mail" class="form-label">Your e-mail:</label>
                <input type="eail" :class='"form-control input" + store.setDarkStyle' id="mail" name="email" ref="formEmail" v-model="email" placeholder="Enter your e-mail address here">
            </div>
            <div class="mb-3">
            <label for="note" class="form-label">Got any special instructions for me?</label>
            <textarea :class='"form-control input" + store.setDarkStyle' id="note" rows="5" placeholder="Enter any and all notes here"></textarea>
        </div>
        <div class="mb-3 form-check">
            <input type="checkbox" class="form-check-input" id="check" name="check" v-model="check" ref="formCheck">
            <label for="check" class="form-check-label">I agree to the processing of my data</label>
        </div>
        <button class="btn form-button" type="submit">Sign me up!</button>
        </form>
    </div>
</template>

<style scoped>
.input-dark
{
    border-color: #4D5154;
    background-color: #212529;
    color: white;
}

.input-dark::placeholder
{
    color: #92908D
}

.form-heading
{
    text-align: center;
    font-size: 30px;
    margin-bottom: 0px;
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

h2
{
    font-size: 45px;
    font-weight: bold;
    text-align: center;
}
</style>