// pages/protected.tsx
import { GetServerSideProps } from 'next';

const Protected = () => {
  return <h1>Đây là trang được bảo vệ</h1>;
};

export const getServerSideProps: GetServerSideProps = async (context) => {
  const token = context.req.cookies.token; // Hoặc bạn có thể lấy token từ localStorage nếu cần

  if (!token) {
    return {
      redirect: {
        destination: '/auth/signin',
        permanent: false,
      },
    };
  }

  return {
    props: {},
  };
};

export default Protected;
