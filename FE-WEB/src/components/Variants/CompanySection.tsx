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
    return <>No props Default</>;
  }

  // const { sitecoreContext } = useSitecoreContext();
  // const phKey = `container-${props.params.DynamicPlaceholderId}`;
  // const id = props.params.RenderingIdentifier;

  return <>Default Company Section</>;
};

export default Default;
export const AwardsAndAchievements = (props: any) => {
  if (!props || !props.params || !props.fields) {
    return <>No Props AwardsAndAchievements </>;
  }

  return <>AwardsAndAchievements</>;
};

export const CEOMessages = (props: any) => {
  if (!props || !props.params || !props.fields) {
    return <>No Props CEOMessages </>;
  }

  return <>CEOMessages</>;
};

export const CoreValues = (props: any) => {
  if (!props || !props.params || !props.fields) {
    return <>No Props CoreValues </>;
  }

  return <>CoreValues</>;
};

export const Missions = (props: any) => {
  if (!props || !props.params || !props.fields) {
    return <>No Props Missions </>;
  }

  return <>Missions</>;
};
export const Strategies = (props: any) => {
  if (!props || !props.params || !props.fields) {
    return <>No Props Strategies </>;
  }

  return <>Strategies</>;
};

export const Visions = (props: any) => {
  if (!props || !props.params || !props.fields) {
    return <>No Props Visions </>;
  }

  return <>Missions</>;
};
