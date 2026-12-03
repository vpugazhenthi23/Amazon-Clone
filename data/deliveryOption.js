import dayjs from 'https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js';
export const deliveryOption = [{
    id: '1',
    deliveryDays: 7,
    price: 0
}, {
    id: '2',
    deliveryDays: 3,
    price: 499
}, {
    id: '3',
    deliveryDays: 1,
    price: 999
}]

export function getDeliveryOption(deliveryOptionId) {
    let deliveryPeriod;
    deliveryOption.forEach((option) => {
        if (option.id === deliveryOptionId) {
            deliveryPeriod = option;
        }

    });

    return deliveryPeriod || deliveryOption[0];
}

function getWeekendDate(date){
    const weekDate  = date.format('dddd');
    return weekDate === 'Saturday' || weekDate === 'Sunday';   
   
}
export function getDeliveryDate(deliveryOption) {
    let remainingDays = deliveryOption.deliveryDays;
    let deliveryDate = dayjs();

    while(remainingDays > 0){
        deliveryDate = deliveryDate.add(1, 'day');
       
        if(!getWeekendDate(deliveryDate)){
            remainingDays--; //remainingDays = remainingDays -1;
        }
    }
    const dateFormat = deliveryDate.format('dddd, MMMM D');

    return dateFormat;
}