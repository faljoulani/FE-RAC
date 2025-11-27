// const Default = (props: any): JSX.Element => {
//   if (!props || !props.params || !props.fields) {
//     // Return a fallback or null if props are not valid
//     return <></>;
//   }

//   // const { sitecoreContext } = useSitecoreContext();
//   // const phKey = `container-${props.params.DynamicPlaceholderId}`;
//   // const id = props.params.RenderingIdentifier;

//   return <>Default Company Section</>;
// };
// export default Default;
const Default = (props: any) => {
  if (!props || !props.params || !props.fields) {
    return <>No props Promotions Default</>;
  }

  // const { sitecoreContext } = useSitecoreContext();
  // const phKey = `container-${props.params.DynamicPlaceholderId}`;
  // const id = props.params.RenderingIdentifier;

  return <>Promotions</>;
};

export default Default;
