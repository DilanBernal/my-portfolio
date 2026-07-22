import { NextConfig } from 'next';
import createNextIntlPlugin from 'next-intl/plugin';

const nextConfig: NextConfig = {
  sassOptions: {
    additionalData: `$var: red;`,
  },
};

const withNextIntl = createNextIntlPlugin();
export default withNextIntl(nextConfig);