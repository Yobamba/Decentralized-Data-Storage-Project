import { useParams } from "react-router-dom";
import { Button } from "antd";

const UserPage = () => {
  const { id } = useParams();
  return (
    <div>
      <p>User ID: {id}</p>
      <Button>Ant Design Btn</Button>
    </div>
  );
};

export default UserPage;
