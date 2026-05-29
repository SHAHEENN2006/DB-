// الإجابات النموذجية الصحيحة 100% علمياً
    const checkedAnswers = {
        q1: 'D', q2: 'B', q3: 'A', q4: 'C', q5: 'D',
        q6: 'C', q7: 'B', q8: 'C', q9: 'C', q10: 'D',
        q11: 'D', q12: 'A', q13: 'D', q14: 'A', q15: 'C',
        q16: 'C', q17: 'B', q18: 'A', q19: 'D', q20: 'B',
        q21: 'C', q22: 'D', q23: 'D', q24: 'A'
    };

    let fullName = "";

    // ✅ التعديل الأول: ضع هنا الـ Public Key الحقيقي الخاص بك من صفحة Account
    (function(){
        emailjs.init("H2irRF8zDxn4eusXp"); 
    })();

    function startQuiz() {
        const input = document.getElementById('usernameInput').value.trim();
        if(input === "") {
            alert("Please input your full name.");
            return;
        }
        fullName = input;
        document.getElementById('greetingText').innerText = `Active User: ${fullName}`;
        document.getElementById('welcomeScreen').style.display = 'none';
        document.getElementById('examContainer').style.display = 'block';
    }

    function updateProgress() {
        let total = Object.keys(checkedAnswers).length;
        let answered = 0;
        for (let key in checkedAnswers) {
            let options = document.getElementsByName(key);
            for(let opt of options) { if(opt.checked) { answered++; break; } }
        }
        document.getElementById('progressText').innerText = `Progress: ${answered} / ${total} solved`;
        document.getElementById('progressBar').style.width = ((answered / total) * 100) + "%";
    }

    function gradeAndSend() {
        let total = Object.keys(checkedAnswers).length;
        let finalScore = 0;

        document.querySelectorAll('.option-label').forEach(l => l.classList.remove('correct-choice', 'wrong-choice'));

        for(let key in checkedAnswers) {
            let coreAns = checkedAnswers[key];
            let options = document.getElementsByName(key);
            let selected = "";

            for(let o of options) { if(o.checked) { selected = o.value; break; } }

            let feedback = document.getElementById('feed_' + key);
            feedback.style.display = 'block';

            if(selected === coreAns) {
                finalScore++;
                document.getElementById(`label_${key}_${coreAns}`).classList.add('correct-choice');
                feedback.className = "feedback-text feedback-correct";
                feedback.innerHTML = "✓ Correct Answer.";
            } else {
                if(selected !== "") {
                    let wl = document.getElementById(`label_${key}_${selected}`);
                    if(wl) wl.classList.add('wrong-choice');
                }
                document.getElementById(`label_${key}_${coreAns}`).classList.add('correct-choice');
                feedback.className = "feedback-text feedback-wrong";
                feedback.innerHTML = `✗ Incorrect. Core Answer: (${coreAns})`;
            }
        }

        let ratio = Math.round((finalScore / total) * 100);
        const banner = document.getElementById('scoreBanner');
        banner.style.display = 'block';
        document.getElementById('finalScoreText').innerText = `${fullName} - Result: ${finalScore} / ${total}`;
        document.getElementById('finalPercentText').innerText = `Accuracy Rate: ${ratio}%`;

        if(ratio >= 50) {
            banner.style.borderColor = "var(--neon-green)";
            banner.style.color = "var(--neon-green)";
            banner.style.boxShadow = "0 0 15px rgba(57, 255, 20, 0.3)";
        } else {
            banner.style.borderColor = "var(--neon-red)";
            banner.style.color = "var(--neon-red)";
            banner.style.boxShadow = "0 0 15px rgba(255, 49, 49, 0.3)";
        }

        window.scrollTo({top: 0, behavior: 'smooth'});

        // دالة إرسال التقرير للإيميل
        sendResultToGmail(fullName, finalScore, total, ratio);
    }

    function sendResultToGmail(name, score, total, percent) {
        const statusDiv = document.getElementById('emailStatus');
        statusDiv.innerText = "⚡ Transmitting results to control room Gmail...";

        let templateParams = {
            student_name: name,
            student_score: `${score} / ${total}`,
            accuracy_rate: `${percent}%`,
            submit_time: new Date().toLocaleString()
        };

        // ✅ التعديل الثاني: تم ضبط الترتيب الصحيح وضبط الـ Service ID الخاص بك
        // استبدل فقط 'template_xxxxxx' بالـ Template ID الفعلي الذي أنشأته
        emailjs.send('service_30hw704', 'template_gwpwj36', templateParams)
            .then(function(response) {
                statusDiv.style.color = "var(--neon-green)";
                statusDiv.innerText = "🟢 Results securely delivered to your Gmail account successfully!";
            }, function(error) {
                statusDiv.style.color = "var(--neon-red)";
                statusDiv.innerText = "🔴 Transmission failed. (Please configure EmailJS Service & Template IDs).";
                console.log('EmailJS Error:', error);
            });
    }