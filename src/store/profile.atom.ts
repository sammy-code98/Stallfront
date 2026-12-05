import { atom } from "jotai";

export type PERSONALINFO = "PERSONALDET" | "ADDRESSINFO" | "IDVERIFICATION";

export type BUSINESSiNFO =
  | "BUSINESSDET"
  | "CONTACTINFO"
  | "ADDRESS"
  | "REGISTRATION";

export type CREATESTOREINFO =
  | "STOREINFO"
  | "CONTACTDET"
  | "TAX"
  | "PAYMENT"
  | "SHIPPING";

export const personalInfoStep = atom<PERSONALINFO>("PERSONALDET");

export const businessInfoStep = atom<BUSINESSiNFO>("BUSINESSDET");

export const createStoreInfoStep = atom<CREATESTOREINFO>("STOREINFO");

export const personalInfoFormData = atom({
  personalDet: {
    // profileImage: "",
    nationality: "",
    dateOfBirth: "",
    gender: "",
  },
  addressInfo: {
    residence: "",
    street: "",
    state: "",
    city: "",
    postalCode: "",
  },
  idVerification: {
    idType: "",
    idNumber: "",
    // idFrontImg: "",
    // idBackImg: "",
    // selfieImg: "",
  },
});

export const businessInfoFormData = atom({
  businessDet: {
    // bussinessLogo:""
    businessName: "",
    businessType: "",
    businessCat: "",
    businessDesc: "",
  },
  contactInfo: {
    phoneNumber: "",
    emailAddress: "",
    website: "",
    socialMedia: "",
  },
  address: {
    incorporationCountry: "",
    streetAddress: "",
    state: "",
    city: "",
    postalCode: "",
  },
  registration: {
    taxIdNumber: "",
    bizRegNumber: "",
    // bizRegDoc: "",
    role: "",
    // beneficiary: "",
    // confirmation: false,
  },
});

export const createStoreInfoFormData = atom({
  storeInfo: {
    // logo:"",
    // sameAsBusiness:""
    storeName: "",
    storeDesc: "",
    storeCat: "",
  },
  contactDet: {
    storePhone: "",
    storeEmail: "",
    //supportContact:"",
    // businessAddress:""
    street: "",
    state: "",
    city: "",
    postalCode: "",
    map: "",
  },
  tax: {
    // isNafdacReg:""
    nafDacReg: "",
    // nafDacDoc: "",
    // isVat:""
  },
  payment: {
    payoutMethod: "",
    bankName: "",
    bankAcct: "",
    bankAcctName: "",
    payoutFrequency: "",
  },
  shipping: {
    // shipLocation:""
    processTime: "",
    // handleOrders: "",
    // warehouseRoute: "",
    returns: "",
  },
});
