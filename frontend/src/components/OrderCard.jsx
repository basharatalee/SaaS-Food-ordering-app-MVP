import React from 'react';


export default function OrderCard({ item }){
return (
<div className="flex items-center justify-between">
<div>
<div className="font-medium">{item.name}</div>
<div className="text-sm text-gray-500">Qty: {item.qty}</div>
</div>
<div className="text-right">
<div className="font-semibold">${(item.qty*item.price).toFixed(2)}</div>
</div>
</div>
);
}