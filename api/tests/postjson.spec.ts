import{test,expect} from '@playwright/test';
import jsonbody from  '../../test-data/postapi.spec.json';
test('json file',async({request})=>{
 const jsonfile =   await request.post('https://restful-booker.herokuapp.com/booking',{
    data:jsonbody,
})
   const response = await jsonfile.json();
    expect(jsonfile.status()).toBe(200);
    console.log(response);
    expect(response.booking).toHaveProperty("firstname","akil")
})