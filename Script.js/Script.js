function calculateHearts() {

    const total = Number(document.getElementById("hearts").value);
    const days = Number(document.getElementById("days").value);
    const results = document.getElementById("results");

    if (!Number.isSafeInteger(total) || total <= 0) {
        results.textContent = "Enter a valid total of hearts.";
        return;
    }

    if (!Number.isInteger(days) || days <= 0) {
        results.textContent = "Enter a valid number of days.";
        return;
    }

    const voting = total * 0.65;
    const pastDay = total * 0.20;
    const emergency = total * 0.15;

    const daily = Math.floor(voting / days);

    results.innerHTML = `
        <h2>💜 Heart Distribution</h2>

        <p>65% - Voting allocation:
        ${Math.floor(voting).toLocaleString()}</p>

        <p>20% - Past-day reserve:
        ${Math.floor(pastDay).toLocaleString()}</p>

        <p>15% - Emergency fund:
        ${Math.floor(emergency).toLocaleString()}</p>

        <hr>

        <h2>Daily Voting Plan</h2>
        <p>Days remaining: ${days}</p>

        <h2>${daily.toLocaleString()}</h2>
        <p>Hearts per day</p>

        <p>Unused voting allocation:
        ${(voting - daily * days).toLocaleString()}</p>

        <hr>

        <h2>Emergency Fund</h2>
        <p>Do you want to use your emergency fund?</p>

        <button onclick="useEmergency(false)">No</button>
        <button onclick="useEmergency(true)">Yes</button>

        <div id="emergencyOptions"></div>
    `;

    window.heartData = {
        emergency: emergency,
        voting: voting,
        days: days,
        daily: daily
    };
}

/** @param {boolean} answer */
function useEmergency(answer) {

    const area = document.getElementById("emergencyOptions");
    const fund = window.heartData.emergency;

    if (!answer) {
        area.innerHTML = `
            <p>Emergency fund remains untouched.</p>
            <h3>${fund.toLocaleString()} hearts remaining</h3>
        `;
        return;
    }

    area.innerHTML = `
        <label>Percentage of emergency fund to use:</label>

        <input type="number" id="emergencyPercent"
        placeholder="Enter percentage" min="0" max="100">

        <button onclick="calculateEmergency()">
            Calculate emergency usage
        </button>

        <div id="emergencyResult"></div>
    `;
}

function calculateEmergency() {

    const percent = Number(
        document.getElementById("emergencyPercent").value
    );

    const fund = window.heartData.emergency;
    const area = document.getElementById("emergencyResult");

    if (!Number.isFinite(percent) || percent < 0 || percent > 100) {
        area.textContent = "Enter a percentage between 0 and 100.";
        return;
    }

    const used = fund * percent / 100;
    const remaining = fund - used;

    area.innerHTML = `
        <h3>Emergency Fund Results</h3>

        <p>Percentage used: ${percent}%</p>
        <p>Hearts used: ${Math.floor(used).toLocaleString()}</p>

        <p>Remaining emergency fund:
        ${Math.floor(remaining).toLocaleString()}</p>
    `;
}

window.calculateHearts = calculateHearts;
window.useEmergency = useEmergency;
window.calculateEmergency = calculateEmergency;
