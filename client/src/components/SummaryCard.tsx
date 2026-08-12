type SummaryCardProps = {
  title: string;
  amount: number;
};

function SummaryCard({ title, amount }: SummaryCardProps) {
  return (
    <div>
      <h3>{title}</h3>

      <p>₹ {amount}</p>
    </div>
  );
}

export default SummaryCard;