function generateQrCodeUrl(id) {
  if (typeof id !== 'string') {
    throw new TypeError('The id parameter must be a string.');
  }

  const encodedId = encodeURIComponent(id);
  return `https://api.qrserver.com/v1/create-qr-code/?size=160x160&data=${encodedId}`;
}

function getInvoiceHtml(
  orderLine,
  deliveryFees,
  totalCost,
  orderNumber,
  id,
  order
) {
  const qrCodeUrl = generateQrCodeUrl(id);
  const storeName = order?.Store?.name || 'Unknown Store';
  const storeAddress = order?.Store?.address?.name || 'Unknown Address';
  
  return `
<html>
  <head>
    <meta charset="UTF-8">  
    <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, minimum-scale=1.0, user-scalable=no" />
    <meta http-equiv="X-UA-Compatible" content="ie=edge">  
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/twitter-bootstrap/3.3.7/css/bootstrap.min.css" />
  </head>
  <body style="text-align: center;">
    <table class="body-wrap" style="width: 100%; background-color: #f6f6f6;">
      <tbody>
        <tr>
          <td class="container" width="600" style="display: block; max-width: 600px; margin: 0 auto; clear: both;">
            <div class="content" style="max-width: 600px; margin: 0 auto; padding: 20px;">
              <table class="main" width="100%" cellpadding="0" cellspacing="0" style="background: #fff; border: 1px solid #e9e9e9; border-radius: 3px;">
                <tbody>
                  <tr>
                    <td class="content-wrap aligncenter" style="padding: 20px;">
                      <table width="100%" cellpadding="0" cellspacing="0">
                        <tbody>
                          <tr>
                            <td class="content-block aligncenter" style="padding: 0 0 20px;">
                              <img src="https://i.ibb.co/SNtStZj/pizzaie-logo.png" alt="Pizzaie Logo" style="max-width: 200px; margin: 10px;" />
                            </td>
                          </tr>
                          <tr>
                            <td class="content-block aligncenter" style="padding: 0 0 20px;">
                              <h2>Invoice N° ${orderNumber}</h2>
                            </td>
                          </tr>
                          <tr>
                            <td class="content-block" style="padding: 0 0 20px;">
                              <table class="invoice" style="margin: 10px auto; text-align: left; width: 80%;">
                                <tbody>
                                  ${orderLine.map((item) => {
                                    return `<tr>
                                      <td> 
                                        <p>
                                          ${item.quantity ? item.quantity : "1"}x Pizza ${item.name.split("_")[1]} ${item.size}
                                        </p>
                                        <p>
                                          ${item?.toppings?.map((topping) => {
                                            return `${topping.quantity}x ${topping?.toppingName}`;
                                          }).join(", ")}
                                        </p>
                                      </td>
                                      <td class="alignright" style="text-align: right;">
                                        ${(item.Price * (item.quantity ?? 1)).toFixed(3)} DT
                                      </td>
                                    </tr>`;
                                  }).join('')}
                                  <tr class="total">
                                    <td class="alignright" style="text-align: right;" width="80%">Delivery</td>
                                    <td class="alignright" style="text-align: right;">${deliveryFees} DT</td>
                                  </tr>
                                  <tr class="total">
                                    <td class="alignright" style="text-align: right;" width="80%">Total</td>
                                    <td class="alignright" style="text-align: right;">${totalCost} DT</td>
                                  </tr>
                                </tbody>
                              </table>
                            </td>
                          </tr>
                          <tr>
                            <td class="content-block aligncenter" style="padding: 0 0 20px;">
                              <img src="${qrCodeUrl}" alt="QR Code" style="max-width: 200px; margin: 10px;" />
                            </td>
                          </tr>
                          <tr>
                            <td class="content-block aligncenter" style="padding: 0 0 20px;">
                              ${storeName} ${storeAddress}
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </td>
        </tr>
      </tbody>
    </table>
  </body>
  <style>
    * {
      margin: 0;
      padding: 0;
      font-family: "Helvetica Neue", "Helvetica", Helvetica, Arial, sans-serif;
      box-sizing: border-box;
      font-size: 14px;
    }
    img {
      max-width: 100%;
    }
    body {
      -webkit-font-smoothing: antialiased;
      -webkit-text-size-adjust: none;
      width: 100% !important;
      height: 100%;
      line-height: 1.6;
      background-color: #f6f6f6;
    }
    table td {
      vertical-align: top;
    }
    .qr-code {
      max-width: 200px;
      margin: 10px;
    }
    .body-wrap {
      background-color: #f6f6f6;
      width: 100%;
    }
    .container {
      display: block !important;
      max-width: 600px !important;
      margin: 0 auto !important;
      clear: both !important;
    }
    .content {
      max-width: 600px;
      margin: 0 auto;
      display: block;
      padding: 20px;
    }
    .main {
      background: #fff;
      border: 1px solid #e9e9e9;
      border-radius: 3px;
    }
    .content-wrap {
      padding: 20px;
    }
    .content-block {
      padding: 0 0 20px;
    }
    .header {
      width: 100%;
      margin-bottom: 20px;
    }
    .footer {
      width: 100%;
      clear: both;
      color: #999;
      padding: 20px;
    }
    .footer a {
      color: #999;
    }
    .footer p,
    .footer a,
    .footer unsubscribe,
    .footer td {
      font-size: 12px;
    }
    h1,
    h2,
    h3 {
      font-family: "Helvetica Neue", Helvetica, Arial, "Lucida Grande", sans-serif;
      color: #000;
      margin: 40px 0 0;
      line-height: 1.2;
      font-weight: 400;
    }
    h1 {
      font-size: 32px;
      font-weight: 500;
    }
    h2 {
      font-size: 24px;
    }
    h3 {
      font-size: 18px;
    }
    h4 {
      font-size: 14px;
      font-weight: 600;
    }
    ul,
    ol {
      margin-bottom: 10px;
      font-weight: normal;
    }
    ul li,
    ol li {
      margin-left: 5px;
      list-style-position: inside;
    }
    a {
      color: #1ab394;
      text-decoration: underline;
    }
    .btn-primary {
      text-decoration: none;
      color: #fff;
      background-color: #1ab394;
      border: solid #1ab394;
      border-width: 5px 10px;
      line-height: 2;
      font-weight: bold;
      text-align: center;
      cursor: pointer;
      display: inline-block;
      border-radius: 5px;
      text-transform: capitalize;
    }
    .last {
      margin-bottom: 0;
    }
    .first {
      margin-top: 0;
    }
    .aligncenter {
      text-align: center;
    }
    .alignright {
      text-align: right;
    }
    .alignleft {
      text-align: left;
    }
    .clear {
      clear: both;
    }
    .invoice {
      margin: 10px auto;
      text-align: left;
      width: 80%;
    }
    .invoice td {
      padding: 5px 0;
    }
    .invoice .invoice-items {
      width: 100%;
    }
    .invoice .invoice-items td {
      border-top: #eee 1px solid;
    }
    .invoice .invoice-items .total td {
      border-top: 2px solid #333;
      border-bottom: 2px solid #333;
      font-weight: 700;
    }
  </style>
</html>
`;
}

export default getInvoiceHtml;
