import usePluginsStore from "@/store/PluginsStore";

// False on open-source 但问智测, which has no sign-in and so no API keys.
const useHasApiKeys = () => usePluginsStore((state) => !!state.getUserApiKey);

export default useHasApiKeys;
