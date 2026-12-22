function rng(min,max) {
    return Math.floor(Math.random() * (max-min)) + min;
};

const date = new Date();
const month = date.getMonth();
backgroundMonth = ''

if (month == 11 || month >= 0 && month <= 1) {
    backgroundMonth += 'Winter';
}
else if (month >= 2 && month <= 4) {
    backgroundMonth += 'Spring'
}
else if (month >= 5 && month <= 7) {
    backgroundMonth += 'Summer'
}
else {
    backgroundMonth += 'Fall'
};

const hour = date.getHours()
backgroundTime = ''

if (hour >= 7 && hour <= 12) {
    backgroundTime += 'Morning'
}
else if (hour >= 12 && hour <= 17) {
    backgroundTime += 'Day'
}
else {
    backgroundTime += 'Evening'
};

const timeLink = 'url(../images/Time/' + backgroundMonth + backgroundTime + '.jpg' + ')';
document.documentElement.style.setProperty('--ImageLink', timeLink);

console.log('На этот момент - ', backgroundMonth + backgroundTime);

neavetv_colors = ['red','orange','yellow','salad','green','turquoise','cyan','azure','blue','purple','magenta','crimson','black','white'];

document.addEventListener("DOMContentLoaded", () => {
    const neavetv = document.querySelector('#neavetv');
    if (!neavetv) return;
    neavetv.style.setProperty('--projB', 'var(--' + neavetv_colors[rng(0,neavetv_colors.length)] + ')');
});