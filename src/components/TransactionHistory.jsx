import transactions from "../transactions.json";

export const TransactionHistory = ({ id, type, amount, currency }) => {
  return (
    <>
      <table class="transaction-history">
        <thead>
          <tr>
            <th>Type</th>
            <th>Amount</th>
            <th>Currency</th>
          </tr>
        </thead>

        <tbody>
          {transactions.map((item) => {
            return (
              <>
                <tr>
                  <td>{item.type}</td>
                  <td>{item.amount}</td>
                  <td>{item.currency}</td>
                </tr>
              </>
            );
          })}
        </tbody>
      </table>
    </>
  );
};
