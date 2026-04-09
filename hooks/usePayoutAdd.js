import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchBeneficiaries,
  clearBeneficiaries,
} from "../store/slices/beneficiarySlice";
import { useDebounce } from "use-debounce";

export default function usePayoutAdd() {
  const dispatch = useDispatch();
  const { beneficiaries = [] } = useSelector((s) => s.beneficiary);

  const [form, setForm] = useState({
    transferMode: "IMPS",
    accountNo: "",
    ifscCode: "",
    beneficiaryName: "",
    mobile: "",
    amount: "",
    vpa: "",
    beneficiaryId: "",
  });

  const [errors, setErrors] = useState({});
  const [isVerified, setIsVerified] = useState(false);

  const [debouncedMobile] = useDebounce(form.mobile, 500);

  useEffect(() => {
    if (debouncedMobile?.length >= 10) {
      dispatch(fetchBeneficiaries(debouncedMobile));
    }
  }, [debouncedMobile]);

  useEffect(() => {
    if (debouncedMobile?.length < 10) {
      dispatch(clearBeneficiaries());
    }
  }, [debouncedMobile]);

  const handleChange = (name, value) => {
    setForm((prev) => ({ ...prev, [name]: value }));

    if (["accountNo", "ifscCode", "mobile"].includes(name)) {
      setIsVerified(false);
    }
  };

  const validate = () => {
    const newErrors = {};

    if (!form.mobile) newErrors.mobile = "Mobile required";
    if (!form.amount) newErrors.amount = "Amount required";

    if (form.transferMode === "UPI") {
      if (!form.vpa) newErrors.vpa = "VPA required";
    } else {
      if (!form.accountNo) newErrors.accountNo = "Account required";
      if (!form.ifscCode) newErrors.ifscCode = "IFSC required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  return {
    form,
    errors,
    isVerified,
    beneficiaries,
    setForm,
    setErrors,
    setIsVerified,
    handleChange,
    validate,
  };
}
