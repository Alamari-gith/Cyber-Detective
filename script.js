
const client = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);

let isSignup = false;

const authPage = document.getElementById("auth-page");
const dashboard = document.getElementById("dashboard");
const form = document.getElementById("auth-form");
const message = document.getElementById("message");
const submitBtn = document.getElementById("submit-btn");
const switchBtn = document.getElementById("switch-btn");


// Switch between login and signup

switchBtn.addEventListener("click", () => {

    isSignup = !isSignup;

    document.getElementById("name-group").hidden = !isSignup;

    document.getElementById("full-name").required = isSignup;

    document.getElementById("password").autocomplete =
        isSignup ? "new-password" : "current-password";

    document.getElementById("form-title").textContent =
        isSignup ? "انضم إلى المحققين" : "مرحبًا بك من جديد";

    document.getElementById("form-description").textContent =
        isSignup
            ? "أنشئ حسابك لبدء رحلتك السيبرانية."
            : "سجل دخولك لبدء التحقيقات السيبرانية.";

    submitBtn.textContent =
        isSignup ? "إنشاء الحساب" : "تسجيل الدخول";

    document.getElementById("switch-text").textContent =
        isSignup ? "لديك حساب بالفعل؟" : "ليس لديك حساب؟";

    switchBtn.textContent =
        isSignup ? "تسجيل الدخول" : "إنشاء حساب";

    message.textContent = "";
});


// Authentication

form.addEventListener("submit", async (event) => {

    event.preventDefault();

    const email = document.getElementById("email").value.trim();

    const password = document.getElementById("password").value;

    const fullName =
        document.getElementById("full-name").value.trim();

    if (isSignup && (!fullName || password.length < 8)) {

        showMessage(
            "أدخل اسمك وكلمة مرور لا تقل عن 8 أحرف.",
            false
        );

        return;
    }

    submitBtn.disabled = true;
    switchBtn.disabled = true;

    showMessage("جاري الاتصال...", true);

    try {

        if (isSignup) {

            const { data, error } = await client.auth.signUp({

                email: email,
                password: password,

                options: {
                    data: {
                        full_name: fullName
                    },

                    emailRedirectTo:
                        window.location.origin +
                        window.location.pathname
                }
            });

            if (error) throw error;

            if (!data.session) {

                showMessage(
                    "تحقق من بريدك الإلكتروني لتأكيد الحساب.",
                    true
                );
            }

        } else {

            const { error } =
                await client.auth.signInWithPassword({
                    email: email,
                    password: password
                });

            if (error) throw error;
        }

        document.getElementById("password").value = "";

    } catch (error) {

        showMessage(error.message, false);

    } finally {

        submitBtn.disabled = false;
        switchBtn.disabled = false;
    }
});


// Display messages

function showMessage(text, success) {

    message.textContent = text;

    message.style.color =
        success ? "#36d4c8" : "#ff8585";
}


// Manage user session

client.auth.onAuthStateChange((event, session) => {

    if (session) {

        authPage.hidden = true;
        dashboard.hidden = false;

        document.getElementById("detective-name").textContent =
            session.user.user_metadata.full_name || "Detective";

    } else {

        authPage.hidden = false;
        dashboard.hidden = true;
    }
});


// Logout

document.getElementById("logout-btn")
.addEventListener("click", async () => {

    const { error } = await client.auth.signOut();

    if (error) {
        alert("تعذر تسجيل الخروج، حاول مرة أخرى.");
    }
});
