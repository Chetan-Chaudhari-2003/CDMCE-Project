import './CounterfactualTable.css'

const CounterfactualTable = ({ data }) => {
  return (
    // <table border="1" cellPadding="5" style={{ borderCollapse: 'collapse', marginBottom: '1rem' }}>
    //   <thead>
    //     <tr>
    //       {Object.keys(data).map((key) => (
    //         <th key={key}>{key}</th>
    //       ))}
    //     </tr>
    //   </thead>
    //   <tbody>
    //     <tr>
    //       {Object.values(data).map((val, idx) => (
    //         <td key={idx}>{val}</td>
    //       ))}
    //     </tr>
    //   </tbody>
    // </table>

    <table className="cf-table">
      <thead>
        <tr>
          {Object.keys(data).map((key) => (
            <th key={key}>{key}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        <tr>
          {Object.values(data).map((val, idx) => (
            <td key={idx}>{val}</td>
          ))}
        </tr>
      </tbody>
    </table>

  );
};

export default CounterfactualTable;  