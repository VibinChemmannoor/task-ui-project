import Style from './usecase.module.scss'

const UseCases = () => {
  return (
    <div className={Style.use_case_container}>
      <h1 className={Style.use_case_title}>Use Cases</h1>
      <div className={Style.use_cases}>
        <div className={Style.use_ase_item}>
          <h1>Data Governance</h1>
          <p>Modernize and automate your data</p>
        </div>
        <div className={Style.use_case_item}>
          <h1>Safe Process Management</h1>
          <p>Modernize and automate your data. Safe Process Management</p>
        </div>
        <div className={Style.use_case_item}>
          <h1>Customer Support and Tech Troubleshooting</h1>
          <p>
            Modernize and automate your data. Support and tech troubleshooting
          </p>
        </div>
      </div>
    </div>
  );
};
export default UseCases
