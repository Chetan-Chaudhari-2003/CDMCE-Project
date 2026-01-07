import { useState } from 'react';
import axios from 'axios';
import PredictionResult from './PredictionResult';

import './PredictionForm.css'
import LocalExplanation from './LocalExplanation';

const PredictionForm = () => {
    const [formData, setFormData] = useState({
        credit_score: '',
        DTI: '',
        monthly_income: '',
        loan_amount_requested: '',
        loan_duration_months: '',
        savings_amount: '',
        co_applicant_income: '',
        collateral_provided: '',
        existing_debts: '',
        years_in_job: '',
        employment_status: '',
        num_recent_enquiries_last_6_months: '',
        loan_purpose: '',
        age: '',
        credit_card_user: '',
        city_tier: '',
        residence_type: '',
        educational_status: '',
        marital_status: '',
        gender: '',
        num_counterfactuals: 3  // default value
    });

    const [result, setResult] = useState(null);
    const [confidence, setConfidence] = useState(null);
    const [localShap, setLocalShap] = useState(null);

    const [counterfactuals, setCounterfactuals] = useState([]);

    const [employmentStatus, setEmploymentStatus] = useState('');
    const [coApplicantExists, setCoApplicantExists] = useState(false);


    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        // Convert string fields that are expected as numbers into integers
        const parsedData = {
            ...formData,
            credit_score: parseInt(formData.credit_score),
            DTI: parseFloat(formData.DTI),
            monthly_income: parseInt(formData.monthly_income),
            loan_amount_requested: parseInt(formData.loan_amount_requested),
            loan_duration_months: parseInt(formData.loan_duration_months),
            savings_amount: parseInt(formData.savings_amount),
            co_applicant_income: parseInt(formData.co_applicant_income),
            existing_debts: parseInt(formData.existing_debts),
            years_in_job: parseInt(formData.years_in_job),
            num_recent_enquiries_last_6_months: parseInt(formData.num_recent_enquiries_last_6_months),
            age: parseInt(formData.age),
            num_counterfactuals: parseInt(formData.num_counterfactuals)
        };

        delete parsedData.dti_percent;

        console.log("Parsed Data being sent to backend:", parsedData);

        try {
            const res = await axios.post('http://localhost:5000/predict/predict', parsedData);
            setResult(res.data.prediction);
            setConfidence(res.data.confidence);
            setCounterfactuals(res.data.counterfactuals || []);    // this is new edit
            setLocalShap(res.data.local_shap || null); // ✅ Store SHAP explanation
        } catch (err) {
            console.error(err);
            alert(
                err.response?.data?.message
                    ? `Error: ${err.response.data.message}`
                    : `Error occurred while fetching prediction: ${err.message}`
            );
        }
    };


    return (
        <div className='form'>
            <form onSubmit={handleSubmit} className="form-section">
                <h3 className='form-heading'>Enter Details for Credit Prediction</h3> <hr className='hr' />

                <fieldset className='fieldset'>
                    <legend className='legend'>Personal Details</legend>

                    {/* Age Field */}
                    <div className='inp-field'>
                        <label className='label' htmlFor="age">Age:</label>
                        <input className='input-number'
                            type="number"
                            id="age"
                            name="age"
                            min={18}
                            max={60}
                            value={formData.age}
                            onChange={handleChange}
                            required
                        />
                        <div className='range'><h5 className='minmax'>Min</h5> <h6 className='range-val'>18</h6> <h5 className='minmax'> Max</h5> <h6 className='range-val'>60</h6></div>
                    </div>

                    {/* Gender Field */}
                    <div className='inp-field'>
                        <label className='label' htmlFor="gender">Gender:</label>
                        <select className='input-number'
                            id="gender"
                            name="gender"
                            value={formData.gender}
                            onChange={handleChange}
                            required
                        >
                            <option className='select' value="">-- Select Gender --</option>
                            <option className='select' value="Male">Male</option>
                            <option className='select' value="Female">Female</option>
                            <option className='select' value="Other">Other</option>
                        </select>
                    </div>

                    {/* Marital Status */}
                    <div className='inp-field'>
                        <label className='label' htmlFor="marital_status">Marital Status:</label>
                        <select className='input-number'
                            id="marital_status"
                            name="marital_status"
                            value={formData.marital_status}
                            onChange={handleChange}
                            required
                        >
                            <option value="">-- Select Marital Status --</option>
                            <option value="Single">Single</option>
                            <option value="Married">Married</option>
                            <option value="Divorced / Separated">Divorced / Separated</option>
                        </select>
                    </div>

                    {/* Educational Status */}
                    <div className='inp-field'>
                        <label className='label' htmlFor="educational_status">Education:</label>
                        <select className='input-number'
                            id="educational_status"
                            name="educational_status"
                            value={formData.educational_status}
                            onChange={handleChange}
                            required
                        >
                            <option value="">-- Select Education --</option>
                            <option value="Illiterate">Illiterate</option>
                            <option value="10th Pass">10th Pass</option>
                            <option value="Diploma">12th Pass / Diploma</option>
                            <option value="Graduate">Graduate</option>
                            <option value="Postgraduate & Above">Postgraduate & Above</option>
                        </select>
                    </div>

                    {/* City Tier */}
                    <div className='inp-field'>
                        <label className='label' htmlFor="city_tier">City Type:</label>
                        <select className='input-number'
                            id="city_tier"
                            name="city_tier"
                            value={formData.city_tier}
                            onChange={handleChange}
                            required
                        >
                            <option value="">-- Select City Type --</option>
                            <option value="Urban">Urban</option>
                            <option value="Semi-Urban">Semi-Urban</option>
                            <option value="Metropolitan">Metropolitan</option>
                            <option value="Rural">Rural</option>
                        </select>
                    </div>

                    {/* Residence Type */}
                    <div className='inp-field'>
                        <label className='label' htmlFor="residence_type">Residence Type:</label>
                        <select className='input-number'
                            id="residence_type"
                            name="residence_type"
                            value={formData.residence_type}
                            onChange={handleChange}
                            required
                        >
                            <option value="">-- Select Residence --</option>
                            <option value="Rented">Rented</option>
                            <option value="No permanent residence">No permanent residence</option>
                            <option value="Family-owned">Family-owned</option>
                            <option value="Own house/apartment">Own house / apartment</option>
                        </select>
                    </div>

                </fieldset>

                <hr className='hr' />

                <fieldset className='fieldset'>
                    <legend className='legend'>Employment and Income</legend>

                    {/* Employment Status */}
                    <div className='inp-field'>
                        <label className='label' htmlFor="employment_status">Employment Status:</label>
                        <select className='input-number'
                            id="employment_status"
                            name="employment_status"
                            value={formData.employment_status}
                            onChange={(e) => {
                                const value = e.target.value;
                                setEmploymentStatus(value);
                                setFormData({ ...formData, employment_status: value, years_in_job: value === 'Unemployed' ? 0 : formData.years_in_job });
                            }}
                            required
                        >
                            <option value="">-- Select Status --</option>
                            <option value="Full Time Employee">Full Time Employee</option>
                            <option value="Part Time Employee">Part Time Employee</option>
                            <option value="Self Employed">Self Employed</option>
                            <option value="Unemployed">Unemployed</option>
                        </select>
                    </div>

                    {/* Years in Job (shown only if NOT Unemployed) */}
                    {employmentStatus && employmentStatus !== 'Unemployed' && (
                        <div className='inp-field'>
                            <label className='label' htmlFor="years_in_job">Years in Job:</label>
                            <input className='input-number2'
                                type="number"
                                id="years_in_job"
                                name="years_in_job"
                                min={0}
                                max={10}
                                value={formData.years_in_job}
                                onChange={handleChange}
                                required
                            />
                            <div className='range2'><h5 className='minmax'>Min</h5> <h6 className='range-val'>0</h6> <h5 className='minmax'> Max</h5> <h6 className='range-val'>10</h6></div>
                        </div>
                    )}

                    {/* Monthly Income */}
                    <div className='inp-field'>
                        <label className='label' htmlFor="monthly_income">Monthly Income (₹):</label>
                        <input className='input-number3'
                            type="number"
                            id="monthly_income"
                            name="monthly_income"
                            min={100}
                            max={70000}
                            value={formData.monthly_income}
                            onChange={handleChange}
                            required
                        />
                        <div className='range2'><h5 className='minmax3'>Min</h5> <h6 className='range-val3'>₹100</h6> <h5 className='minmax3'> Max</h5> <h6 className='range-val3'>₹70,000</h6></div>
                    </div>

                    {/* Co-Applicant Exist Toggle */}
                    <div className='inp-field'>
                        <label className='label'>Co-Applicant Exists:</label>
                        <div>
                            <label>
                                <input
                                    type="radio"
                                    name="co_applicant_exist"
                                    value="yes"
                                    checked={coApplicantExists === true}
                                    onChange={() => {
                                        setCoApplicantExists(true);
                                        setFormData({ ...formData, co_applicant_income: formData.co_applicant_income || 0 });
                                    }}
                                />
                                Yes
                            </label>
                            <label style={{ marginLeft: '20px' }}>
                                <input
                                    type="radio"
                                    name="co_applicant_exist"
                                    value="no"
                                    checked={coApplicantExists === false}
                                    onChange={() => {
                                        setCoApplicantExists(false);
                                        setFormData({ ...formData, co_applicant_income: 0 });
                                    }}
                                />
                                No
                            </label>
                        </div>
                    </div>

                    {/* Co-Applicant Income (shown only if Exists) */}
                    {coApplicantExists && (
                        <div className='inp-field'>
                            <label className='label2' htmlFor="co_applicant_income">Co-Applicant Income (₹):</label>
                            <input className='input-number3'
                                type="number"
                                id="co_applicant_income"
                                name="co_applicant_income"
                                min={0}
                                max={70000}
                                value={formData.co_applicant_income}
                                onChange={handleChange}
                                required
                            />
                            <div className='range2'><h5 className='minmax'>Min</h5> <h6 className='range-val'>₹0</h6> <h5 className='minmax'> Max</h5> <h6 className='range-val'>₹70,000</h6></div>
                        </div>
                    )}
                </fieldset>

                <hr className='hr' />

                <fieldset className='fieldset'>
                    <legend className='legend'>Financial Details</legend>

                    {/* Credit Card User */}
                    <div className='inp-field'>
                        <label className='label' htmlFor="credit_card_user">Credit Card User:</label>
                        <select className='input-number'
                            id="credit_card_user"
                            name="credit_card_user"
                            value={formData.credit_card_user}
                            onChange={handleChange}
                            required
                        >
                            <option value="">-- Select --</option>
                            <option value="Yes">Yes</option>
                            <option value="No">No</option>
                        </select>
                    </div>

                    {/* Credit Score */}
                    <div className='inp-field'>
                        <label className='label' htmlFor="credit_score">Credit Score:</label>
                        <input className='input-number'
                            type="number"
                            id="credit_score"
                            name="credit_score"
                            min={3}
                            max={900}
                            value={formData.credit_score}
                            onChange={handleChange}
                            required
                        />
                        <div className='range2'><h5 className='minmax3'>Min</h5> <h6 className='range-val'>3</h6> <h5 className='minmax3'> Max</h5> <h6 className='range-val'>900</h6></div>
                    </div>

                    {/* Debt-to-Income Ratio as Percent */}
                    <div className='inp-field'>
                        <label className='label2' htmlFor="dti_percent">Debt-to-Income Ratio (%):</label>
                        <input className='input-number2'
                            type="number"
                            id="dti_percent"
                            name="dti_percent"
                            min={0}
                            max={100}
                            value={formData.dti_percent ?? ''}
                            onChange={(e) => {
                                let val = e.target.value;
                                // Clamp input between 0 and 100
                                if (val === '') {
                                    setFormData(prev => ({ ...prev, dti_percent: '', DTI: 0 }));
                                    return;
                                }
                                val = Math.min(Math.max(Number(val), 0), 100);
                                setFormData(prev => ({
                                    ...prev,
                                    dti_percent: val,
                                    DTI: val / 100,   // store decimal form for backend
                                }));
                            }}
                            required
                        />
                        <div className='range2'><h5 className='minmax3'>Min</h5> <h6 className='range-val3'>0%</h6> <h5 className='minmax3'> Max</h5> <h6 className='range-val3'>100%</h6></div>
                    </div>

                    {/* Savings Amount */}
                    <div className='inp-field'>
                        <label className='label3' htmlFor="savings_amount">Savings Amount (₹):</label>
                        <input className='input-number2'
                            type="number"
                            id="savings_amount"
                            name="savings_amount"
                            min={50}
                            max={200000}
                            value={formData.savings_amount}
                            onChange={handleChange}
                            required
                        />
                        <div className='range2'><h5 className='minmax3'>Min</h5> <h6 className='range-val3'>₹50</h6> <h5 className='minmax3'> Max</h5> <h6 className='range-val3'>₹200,000</h6></div>
                    </div>

                    {/* Existing Debts */}
                    <div className='inp-field'>
                        <label className='label3' htmlFor="existing_debts">Existing Debts (₹):</label>
                        <input className='input-number2'
                            type="number"
                            id="existing_debts"
                            name="existing_debts"
                            min={0}
                            max={1620000}
                            value={formData.existing_debts}
                            onChange={handleChange}
                            required
                        />
                        <div className='range2'><h5 className='minmax3'>Min</h5> <h6 className='range-val3'>₹0</h6> <h5 className='minmax3'> Max</h5> <h6 className='range-val3'>₹1,620,000</h6></div>
                    </div>

                    {/* Recent Enquiries */}
                    <div className='inp-field'>
                        <label className='label' htmlFor="num_recent_enquiries_last_6_months">Recent Enquiries (last 6 months):</label>
                        <input className='input-number2'
                            type="number"
                            id="num_recent_enquiries_last_6_months"
                            name="num_recent_enquiries_last_6_months"
                            min={0}
                            max={10}
                            value={formData.num_recent_enquiries_last_6_months}
                            onChange={handleChange}
                            required
                        />
                        <div className='range2'><h5 className='minmax3'>Min</h5> <h6 className='range-val3'>0</h6> <h5 className='minmax3'> Max</h5> <h6 className='range-val3'>10</h6></div>
                    </div>
                </fieldset>

                <hr className='hr' />

                <fieldset className='fieldset'>
                    <legend className='legend'>Loan Information</legend>

                    {/* Loan Amount Requested */}
                    <div className='inp-field'>
                        <label className='label2' htmlFor="loan_amount_requested">Loan Amount Requested (₹):</label>
                        <input className='input-number3'
                            type="number"
                            id="loan_amount_requested"
                            name="loan_amount_requested"
                            min={600}
                            max={1720000}
                            value={formData.loan_amount_requested}
                            onChange={handleChange}
                            required
                        />
                        <div className='range2'><h5 className='minmax3'>Min</h5> <h6 className='range-val3'>₹600</h6> <h5 className='minmax3'> Max</h5> <h6 className='range-val3'>₹17,20,000</h6></div>
                    </div>

                    {/* Loan Duration (Months) */}
                    <div className='inp-field'>
                        <label className='label2' htmlFor="loan_duration_months">Loan Duration (Months):</label>
                        <input className='input-number3'
                            type="number"
                            id="loan_duration_months"
                            name="loan_duration_months"
                            min={12}
                            max={110}
                            value={formData.loan_duration_months}
                            onChange={handleChange}
                            required
                        />
                        <div className='range2'><h5 className='minmax3'>Min</h5> <h6 className='range-val3'>12 months</h6> <h5 className='minmax3'> Max</h5> <h6 className='range-val3'>110 months</h6></div>
                    </div>

                    {/* Loan Purpose */}
                    <div className='inp-field'>
                        <label className='label' htmlFor="loan_purpose">Loan Purpose:</label>
                        <select className='input-number'
                            id="loan_purpose"
                            name="loan_purpose"
                            value={formData.loan_purpose}
                            onChange={handleChange}
                            required
                        >
                            <option value="">-- Select Purpose --</option>
                            <option value="Debt Consolidation">Debt Consolidation</option>
                            <option value="Renovation/Personal Loan">Renovation/Personal Loan</option>
                            <option value="Car">Car</option>
                            <option value="Marriage/Business">Marriage/Business</option>
                            <option value="HomeEducation/Medical">Home/Education/Medical</option>
                        </select>
                    </div>

                    {/* Collateral Provided */}
                    <div className='inp-field'>
                        <label className='label' htmlFor="collateral_provided">Collateral Provided:</label>
                        <select className='input-number'
                            id="collateral_provided"
                            name="collateral_provided"
                            value={formData.collateral_provided}
                            onChange={handleChange}
                            required
                        >
                            <option value="">-- Select Collateral --</option>
                            <option value="FD / Investments">FD / Investments</option>
                            <option value="Nothing">Nothing</option>
                            <option value="Car">Car</option>
                            <option value="Property / Gold">Property / Gold</option>
                        </select>
                    </div>

                </fieldset>

                <hr className='hr' />

                <fieldset className='fieldset'>
                    <legend className='legend'>Counterfactual Settings</legend>

                    {/* Number of Counterfactuals */}
                    <div className='inp-field'>
                        <label className='label' htmlFor="num_counterfactuals">Number of Counterfactuals to Generate:</label>
                        <input className='input-number'
                            type="number"
                            id="num_counterfactuals"
                            name="num_counterfactuals"
                            min={3}
                            max={6}
                            value={formData.num_counterfactuals}
                            onChange={handleChange}
                            required
                        />
                        <div className='range2'><h5 className='minmax3'>Min</h5> <h6 className='range-val3'>3</h6> <h5 className='minmax3'> Max</h5> <h6 className='range-val3'>6</h6></div>
                    </div>
                </fieldset>


                <button className='button' type="submit">Predict</button>
            </form>

            {result !== null && (
                <div>
                    <div className='prediction-box'>
                        <h4 className='prediction'>Prediction Result: {result === 1 ? 'Approved ✅' : 'Not Approved ❌'}</h4>
                        <h4 className='confidence' >Confidence: {confidence ? (confidence * 100).toFixed(2) + '%' : 'N/A'}</h4>
                    </div>

                    {result === 0 && counterfactuals.length > 0 && (
                        <PredictionResult
                            counterfactuals={counterfactuals}
                            originalData={formData}
                        />
                    )}

                    <div>
                        {localShap && localShap.explanation && (
                            <LocalExplanation
                                explanation={localShap.explanation}
                                predicted_class={localShap.predicted_class}
                            />
                        )}

                    </div>

                </div>
            )}
        </div>
    );
};

export default PredictionForm;
