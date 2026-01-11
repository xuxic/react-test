import React from 'react';

const AboutPage = () => {
  return (
    <div className="container mt-4">
      <h1 className="mb-4">关于我</h1>
      
      <div className="card shadow-sm">
        <div className="card-body">
          <h2 className="card-title mb-4">我是一名程序员</h2>
          
          <p className="lead mb-3">
            热爱编程，对技术充满热情。作为一名程序员，我致力于编写高质量、可维护的代码，
            不断学习新技术和最佳实践。
          </p>
          
          <p className="mb-4">
            我擅长使用现代前端技术栈构建用户友好的应用程序，同时也具备后端开发经验。
            相信技术可以改变世界，希望通过代码创造价值。
          </p>
          
          <div className="mt-4">
            <h3 className="mb-3">技术栈</h3>
            <ul className="list-group list-group-flush">
              <li className="list-group-item">
                <strong>前端：</strong> React, Vue, JavaScript, TypeScript, HTML5, CSS3
              </li>
              <li className="list-group-item">
                <strong>后端：</strong> Node.js, Python, Java
              </li>
              <li className="list-group-item">
                <strong>数据库：</strong> MySQL, MongoDB, PostgreSQL
              </li>
              <li className="list-group-item">
                <strong>工具：</strong> Git, Docker, VS Code
              </li>
            </ul>
          </div>
          
          <div className="alert alert-info mt-4 mb-0">
            <p className="mb-0 fst-italic">
              "代码如诗，逻辑如画。每一行代码都是对完美的追求。"
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
