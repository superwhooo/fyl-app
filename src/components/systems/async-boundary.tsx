type Props = {
    loading?: boolean;
    fallback?: React.ReactNode;
    children: React.ReactNode;
  };
  
  export default function AsyncBoundary({
    loading = false,
    fallback,
    children,
  }: Props) {
    if (loading) {
      return <>{fallback}</>;
    }
  
    return <>{children}</>;
  }