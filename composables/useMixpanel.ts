export const useMixpanel = () => {
  const { $mixpanel } = useNuxtApp();

  return {
    track: (event: string, props?: Record<string, any>) => {
      if ($mixpanel) $mixpanel.track(event, props);
    },
    identify: (id: string, traits?: Record<string, any>) => {
      if ($mixpanel) {
        $mixpanel.identify(id);
        if (traits) $mixpanel.people.set(traits);
      }
    },
    reset: () => {
      if ($mixpanel) $mixpanel.reset();
    },
  };
};
