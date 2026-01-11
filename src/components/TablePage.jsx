import React, { useState } from 'react';

const TablePage = () => {
  const [data] = useState([
    { id: 1, name: '张三', age: 25, email: 'zhangsan@example.com', department: '技术部' },
    { id: 2, name: '李四', age: 30, email: 'lisi@example.com', department: '市场部' },
    { id: 3, name: '王五', age: 28, email: 'wangwu@example.com', department: '设计部' },
    { id: 4, name: '赵六', age: 32, email: 'zhaoliu@example.com', department: '技术部' },
    { id: 5, name: '钱七', age: 27, email: 'qianqi@example.com', department: '运营部' },
  ]);

  return (
    <div className="container mt-4">
      <h1 className="mb-4">员工信息表</h1>
      <table className="table table-striped table-hover table-bordered">
        <thead className="table-dark">
          <tr>
            <th>ID</th>
            <th>姓名</th>
            <th>年龄</th>
            <th>邮箱</th>
            <th>部门</th>
          </tr>
        </thead>
        <tbody>
          {data.map((item) => (
            <tr key={item.id}>
              <td>{item.id}</td>
              <td>{item.name}</td>
              <td>{item.age}</td>
              <td>{item.email}</td>
              <td>{item.department}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default TablePage;
