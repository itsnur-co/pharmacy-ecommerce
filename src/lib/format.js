// Consistent BDT price formatting: ৳1,250
export const bdt = (n) => '৳' + Number(n || 0).toLocaleString('en-IN')


