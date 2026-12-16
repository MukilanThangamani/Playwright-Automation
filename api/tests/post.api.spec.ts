//load playwright module
import{test,expect} from '@playwright/test'

//write a test case
test('Post api',async({request})=>{
   const postapiresp =  await request.post('https://restful-booker.herokuapp.com/booking',{
        data:{
              "firstname": "akil",
              "lastname": "11",
              "totalprice": 700,
              "depositpaid": true,
             "bookingdates": {
             "checkin": "2026-11-14",
             "checkout": "2026-11-20"
               },
              "additionalneeds": "lunch"
            }
});
      const response = await postapiresp.json();
      console.log(response);
    const bid =  await request.get(`https://restful-booker.herokuapp.com/booking/${response.bookingid}`);
    console.log("________________");
    const bidResponse = await bid.json();
    console.log(bidResponse);

       expect(postapiresp.status()).toBe(200);
       expect(response.booking).toHaveProperty("firstname","akil")
})  