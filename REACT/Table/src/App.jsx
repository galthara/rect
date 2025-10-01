import { MdDeleteOutline } from "react-icons/md";
import { MdEdit } from "react-icons/md";

const App = () => {
  return (<>
    <table class="table">
      <thead>
        <tr>
          <th scope="col">Actions</th>
          <th scope="col">Avatar</th>
          <th scope="col">First Name</th>
          <th scope="col">Last Name</th>
          <th scope="col">email</th>

        </tr>
      </thead>
      <tbody>
        <tr>
          <th scope="row">{<MdEdit />}{<MdDeleteOutline />}</th>
          <td>Mark</td>
          <td>Otto</td>
          <td>@mdo</td>
          <td>@mdo</td>
        </tr>
        <tr>
          <th scope="row">{<MdEdit />}{<MdDeleteOutline />}</th>
          <td>Jacob</td>
          <td>Thornton</td>
          <td>@fat</td>
          <td>@mdo</td>
        </tr>
        <tr>
          <th scope="row">{<MdEdit />}{<MdDeleteOutline />}</th>
          <td>John</td>
          <td>Doe</td>
          <td>@social</td>
          <td>@mdo</td>
        </tr>
        <tr>
          <th scope="row">{<MdEdit />}{<MdDeleteOutline />}</th>
          <td>John</td>
          <td>Doe</td>
          <td>@social</td>
          <td>@mdo</td>
        </tr>
        <tr>
          <th scope="row">{<MdEdit />}{<MdDeleteOutline />}</th>
          <td>John</td>
          <td>Doe</td>
          <td>@social</td>
          <td>@mdo</td>
        </tr>
      </tbody>
    </table>
  </>
  )
};
export default App;