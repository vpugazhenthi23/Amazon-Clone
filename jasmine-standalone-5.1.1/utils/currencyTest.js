import {formatMoney} from '../../scripts/utils/currency.js';

describe('test suite : Format Currency' , () => {
    it('converts cents into dollars' , () => {
        expect(formatMoney(2095)).toEqual('20.95');
    })

    it('Works with `0`' , ()=> {
        expect(formatMoney(0)).toEqual('0.00')
    })

    it('Rounds the nearest cents in number', () => {
        expect(formatMoney(2000.5)).toEqual('20.01');
        expect(formatMoney(2000.4)).toEqual('20.00')
    })
})