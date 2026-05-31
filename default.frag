#version 330 core
out vec4 FragColor;

in vec3 color;

uniform vec3 overrideColor;
uniform bool useOverride;

void main()
{
    if (useOverride) {
        FragColor = vec4(overrideColor, 1.0f);
    } else {
        FragColor = vec4(color, 1.0f);      
    }
}